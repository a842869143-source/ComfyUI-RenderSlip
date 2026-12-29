import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
import { Collector } from '../src/collector.ts'
import { Session, keep } from '../src/session.ts'
import { pack } from '../src/records.ts'
import { job, stats } from './fixtures.mjs'
const evt = ([type, detail]) => new CustomEvent(type, { detail })
const until = async (fn) => {
  for (let i = 0; i < 100; i++) {
    if (fn()) return
    await wait(4)
  }
  throw Error('Expected session update')
}
function api(get = (data) => Response.json(data)) {
  const calls = [],
    jobs = new Map()
  return Object.assign(new EventTarget(), {
    calls,
    clientId: 'tab1',
    async fetchApi(path, options) {
      calls.push({ path, options })
      if (path === '/system_stats') return Response.json(stats)
      if (!jobs.has(path)) throw Error('Unexpected request')
      return get(jobs.get(path), path, options)
    },
    send(j, messages = j.messages) {
      jobs.set('/history/' + j.signal.id, j.data)
      for (const m of messages) this.dispatchEvent(evt(m))
    },
  })
}
function area() {
  const map = new Map()
  return {
    getItem: (k) => map.get(k),
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
    values: () => [...map.values()],
  }
}
function setup(get) {
  const host = api(get)
  const rows = [],
    counts = []
  const c = new Collector(
    host,
    (row, seq) => rows.push({ row, seq }),
    (n) => counts.push(n),
    [0, 1, 2],
  )
  c.start()
  return { host, rows, c, counts }
}
test('listens once, waits for history, reads only its own run with GET and ignores duplicate events', async () => {
  let attempts = 0
  const { host, rows, counts, c } = setup((data) => Response.json(attempts++ ? data : {}))
  c.start()
  const j = job()
  for (let i = 0; i < 3; i++) host.send(j)
  await until(() => rows.length)
  host.send(j)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].row.status, 'sampled')
  assert.deepEqual(
    host.calls.map((v) => v.path),
    ['/system_stats', '/history/sample-1', '/history/sample-1'],
  )
  for (const { options } of host.calls) {
    assert.equal(options.method, 'GET')
    assert.equal(options.cache, 'no-store')
    assert.equal(options.redirect, 'error')
    assert.equal(options.body, undefined)
  }
  assert.deepEqual(counts, [1, 1, 0])
  c.stop()
})
test('broadcast interruption, stale success, reconnect, invalid IDs and foreign client do not add rows', async () => {
  const { host, rows, c } = setup()
  const j = job()
  host.send(job({ id: 'not.valid/../id' }))
  host.send(j, j.messages.slice(2))
  host.send(job({ event: 'execution_interrupted' }), [
    ['execution_interrupted', { prompt_id: 'other' }],
  ])
  host.send(j, [j.messages[0]])
  host.dispatchEvent(new CustomEvent('reconnecting'))
  host.send(j, j.messages.slice(2))
  assert.equal(host.calls.length, 0)
  host.send(job({ id: 'wrong-tab', owner: 'stranger' }))
  await wait(15)
  assert.equal(rows.length, 0)
  c.stop()
})
test('batch jobs display in start order, even if earlier history arrives late', async () => {
  const source = api(async (data, path) => {
    if (path.endsWith('slow')) await wait(24)
    return Response.json(data)
  })
  const session = new Session(source, 'zh-CN', area())
  const slow = job({ id: 'slow', steps: 20 }),
    fast = job({ id: 'fast', steps: 14 })
  source.send(slow)
  source.send(fast)
  await until(() => session.rows.length === 2)
  assert.deepEqual(
    session.rows.map((x) => x.slip.steps),
    [14, 20],
  )
  assert.equal(session.count, 0)
  session.dispose()
})
test('reset and pause discard in-flight requests and detach listeners', async () => {
  const { host, rows, c } = setup(async (data) => {
    await wait(16)
    return Response.json(data)
  })
  host.send(job())
  c.reset()
  assert.ok(host.calls.some(({ options }) => options.signal.aborted))
  host.send(job({ id: 'second' }))
  c.stop()
  const count = host.calls.length
  host.send(job({ id: 'third' }))
  await wait(35)
  assert.equal(rows.length, 0)
  assert.equal(host.calls.length, count)
})
test('history unavailable, oversized or malformed fails safe and never promotes a successful websocket alone', async () => {
  for (const responder of [
    () => Response.json({}),
    () => new Response('broken'),
    () => new Response('error', { status: 403 }),
    () => new Response('{}', { headers: { 'content-length': String(9 * 1024 * 1024) } }),
    () => {
      throw Error('no connection')
    },
  ]) {
    const { host, rows, c } = setup(responder)
    host.send(job())
    host.send(job({ id: 'err', event: 'execution_error', error: 'torch.OutOfMemoryError' }))
    await until(() => rows.length === 2)
    assert.equal(rows.find((x) => x.seq === 1).row.status, 'review')
    assert.equal(rows.find((x) => x.seq === 2).row.status, 'oom')
    c.stop()
  }
})
test('tab storage is bounded, restored after refresh and never contains raw IDs, secrets, or arbitrary extra fields', async () => {
  const store = area()
  const host = api()
  const s = new Session(host, 'zh-CN', store)
  let n = 0
  const off = s.subscribe(() => n++)
  for (let i = 1; i <= keep + 5; i++) {
    host.send(job({ id: 'privateJob' + i, steps: i }))
    await until(() => s.count === 0)
  }
  assert.equal(s.rows.length, keep)
  assert.equal(s.rows[0].slip.steps, keep + 5)
  assert.equal(s.rows.at(-1).slip.steps, 6)
  assert.equal(s.lang, 'zh')
  s.toggleLanguage()
  s.setHidden(true)
  s.update(s.rows[0].key, { ...s.rows[0].slip, confirmed: true, unwanted: 'private' })
  s.pause()
  assert.equal(s.paused, true)
  assert.equal(s.lang, 'en')
  assert.ok(n > keep)
  off()
  s.dispose()
  const raw = store.values()[0]
  assert.doesNotMatch(raw, /private|secret|77336778|unwanted|sample-|timestamp|.mp4/i)
  const next = new Session(host, 'zh-CN', store)
  assert.equal(next.rows.length, keep)
  assert.equal(next.lang, 'en')
  assert.equal(next.hide, true)
  assert.equal(next.paused, true)
  assert.equal(next.rows[0].slip.confirmed, true)
  next.pause()
  host.send(job({ id: 'newest', steps: 48 }))
  await until(() => next.rows[0].slip.steps === 48)
  next.remove(next.rows[0].key)
  assert.equal(next.rows.length, keep - 1)
  next.clear()
  assert.equal(next.rows.length, 0)
  assert.equal(JSON.parse(store.values()[0]).rows.length, 0)
  next.dispose()
})
test('corrupt or blocked browser storage cannot stop collection', async () => {
  const host = api()
  const store = {
    getItem: () => '{',
    setItem() {
      throw new Error('blocked')
    },
    removeItem() {
      throw new Error('blocked')
    },
  }
  const s = new Session(host, 'en', store)
  host.send(job())
  await until(() => s.rows.length)
  assert.equal(s.memoryOnly, true)
  assert.equal(s.rows.length, 1)
  const second = area()
  second.setItem(
    'renderslip.session.v1',
    JSON.stringify({ lang: 'other', rows: [{}, 'bad', pack(s.rows[0].slip)] }),
  )
  const restored = new Session(host, 'zh', second)
  assert.equal(restored.rows.length, 1)
  assert.equal(restored.lang, 'zh')
  s.dispose()
  restored.dispose()
})
