import test from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
import { capture, machine } from '../src/capture.ts'
import { ProgressTrace, timingFor, totals } from '../src/profile.ts'
import { Session, keep } from '../src/session.ts'
import { writeJournal } from '../src/journal.ts'
import { csv } from '../src/csv.ts'
import { job, stats } from './fixtures.mjs'

const active = (...ids) => Object.fromEntries(ids.map((id) => [id, { state: 'running' }]))
const record = (j, trace = new ProgressTrace(), elapsed = j.signal.end - j.signal.start) => {
  const slip = capture(j.data, j.signal, machine(stats), 'tab1')
  return timingFor(j.item, j.signal, slip, trace, elapsed)
}
const setup = (opts = {}) => {
  const j = job({ start: 5000, ms: 10000, ...opts })
  j.item.prompt[3].create_time = 4500
  j.messages[1][1].timestamp = 6000
  return j
}
const sensitive =
  /SENSITIVE|private|secret|77336778|node_|sample-1|tab1|create_time|timestamp|\.mp4|\.safetensors|KSampler|\binput\b/i

test('queue wait is separate, cached rows are not timed and malformed timestamps never supply stages', () => {
  const j = setup()
  assert.deepEqual(record(j), {
    serverMs: 10000,
    queuedMs: 500,
    beforeCacheMs: 1000,
    intervals: [],
    unavailable: 'missing',
  })
  for (const value of ['4500', 0, -1, 5001, 4500.1, Infinity, NaN]) {
    j.item.prompt[3].create_time = value
    assert.equal(record(j).queuedMs, null)
  }
  j.item.prompt[3].create_time = 5000
  assert.equal(record(j).queuedMs, 0)
  assert.equal(record(setup({ cached: ['4'] })), null)
  assert.equal(record(setup({ cached: ['9'] })), null)
  assert.equal(record(job()), null)
  const err = setup({ event: 'execution_error' })
  err.messages[1][1].timestamp = 4999
  assert.equal(record(err).beforeCacheMs, null)
  err.messages[1][1].timestamp = 15001
  assert.equal(record(err).beforeCacheMs, null)
  err.messages[1][1].timestamp = 6000
  err.messages.push(err.messages[1])
  assert.equal(record(err).beforeCacheMs, null)
  const reordered = setup({ event: 'execution_error' })
  reordered.messages.push(reordered.messages.splice(1, 1)[0])
  assert.equal(record(reordered).beforeCacheMs, null)
  const interrupted = setup({ event: 'execution_interrupted' })
  interrupted.messages.splice(1, 1)
  assert.equal(record(interrupted).serverMs, 10000)
  assert.equal(record(interrupted).beforeCacheMs, null)
})

test('changes in observed state partition elapsed time, merging contiguous phases and counting parallel events once', () => {
  const j = setup()
  const t = new ProgressTrace()
  const at = (ms, ...ids) => t.observe(active(...ids), j.signal.id, ms)
  at(300, '1')
  at(320, '1')
  at(900, '8')
  at(1000, '3')
  at(1200, '4')
  at(6300, '4', '5')
  at(6400, '5')
  at(7400)
  at(7500, '4')
  at(8500, '9')
  at(9710, 'SENSITIVE')
  j.graph.SENSITIVE = {
    class_type: 'SECRET_PRIVATE',
    _meta: { title: 'private name' },
    inputs: { password: 'private' },
  }
  const p = record(j, t, 10010)
  assert.equal(p.serverMs, 10000)
  assert.deepEqual(
    p.intervals.map((i) => [i.stage, i.ms]),
    [
      ['gap', 300],
      ['load', 700],
      ['prepare', 200],
      ['sample', 5100],
      ['overlap', 100],
      ['decode', 1000],
      ['gap', 100],
      ['sample', 1000],
      ['output', 1210],
      ['other', 300],
    ],
  )
  const groups = totals(p.intervals)
  assert.deepEqual(groups[0], { stage: 'sample', ms: 6100 })
  assert.equal(
    groups.reduce((n, i) => n + i.ms, 0),
    10010,
  )
  assert.doesNotMatch(JSON.stringify(p), sensitive)
  assert.equal(p.unavailable, null)
})

test('cached nodes, malformed snapshots and mismatched inner ids cannot become active intervals', () => {
  const j = setup()
  const t = new ProgressTrace()
  const at = (ms, nodes) => t.observe(nodes, j.signal.id, ms)
  at(0, active('2'))
  at(100, { 1: { state: 'running', prompt_id: 'foreign' } })
  at(200, { 1: { state: 'running', node_id: 'other' } })
  at(220, { 1: { state: 'running', node_id: { toString: null } } })
  at(240, { 1: { state: 'pending' } })
  at(250, { 1: { state: 'finished' } })
  at(260, active('x'.repeat(260)))
  at(280, { 1: { state: 'other' } })
  at(310, active('1'))
  at(310, active('4'))
  at(150, active('5'))
  at(311, { 4: { state: 'running', node_id: 4, prompt_id: j.signal.id } })
  at(5300, { 4: { state: 'finished' } })
  at(6600, null)
  const p = record(j, t)
  assert.deepEqual(
    p.intervals.map((i) => [i.stage, i.ms]),
    [
      ['gap', 310],
      ['sample', 4990],
      ['gap', 4700],
    ],
  )
  assert.equal(record(j, t, 17000).unavailable, 'lag')
  assert.deepEqual(record(j, t, 17000).intervals, [])
  assert.equal(record(j, t, 17000).serverMs, 10000)
})

test('long runs bound trace size, ignoring redundant progress and suppressing truncated data', () => {
  const j = setup()
  const t = new ProgressTrace()
  for (let i = 0; i < 2000; i++) t.observe(active('4'), j.signal.id, i)
  assert.deepEqual(record(j, t).intervals, [{ stage: 'sample', ms: 10000 }])
  for (let i = 2000; i < 4000; i++) t.observe(active(i % 2 ? '4' : '5'), j.signal.id, i)
  assert.equal(record(j, t).unavailable, 'limit')
  assert.deepEqual(record(j, t).intervals, [])
})

function local() {
  const map = new Map()
  const storage = {
    getItem: (k) => map.get(k),
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
  }
  const jobs = new Map(),
    calls = []
  const host = Object.assign(new EventTarget(), {
    clientId: 'tab1',
    async fetchApi(path) {
      calls.push(path)
      if (path === '/system_stats') return Response.json(stats)
      if (!jobs.has(path)) throw Error('unexpected request')
      return Response.json(jobs.get(path))
    },
  })
  const session = new Session(host, 'en', storage)
  const send = (type, detail) => host.dispatchEvent(new CustomEvent(type, { detail }))
  const run = async (j) => {
    jobs.set('/history/' + j.signal.id, j.data)
    for (const [name, d] of j.messages) send(name, d)
    for (let i = 0; i < 50 && session.count; i++) await wait(2)
    assert.equal(session.count, 0)
  }
  return { host, session, storage, send, run, calls }
}

test('live timings are ephemeral, scoped to the corresponding row and absent from storage, CSV and JSON', async () => {
  const { session: s, host, storage, run, calls } = local()
  await run(setup({ id: 'private-job' }))
  const first = s.rows[0]
  assert.equal(s.profile(first.key).queuedMs, 500)
  assert.deepEqual(calls, ['/system_stats', '/history/private-job'])
  const md = [
    storage.getItem('renderslip.session.v1'),
    writeJournal([first.slip], false),
    csv([first.slip], false),
  ]
  assert.doesNotMatch(md.join(' '), /private|queue|cachems|interval|serverms|observed|4500|6000/i)
  await run(setup({ id: 'foreign', owner: 'tab2' }))
  assert.equal(s.rows.length, 1)
  assert.equal(s.profile(first.key + 1), null)
  s.update(first.key, { ...first.slip, confirmed: true })
  assert.equal(s.profile(first.key).queuedMs, 500)
  s.dispose()
  assert.equal(s.profile(first.key), null)
  const restored = new Session(host, 'en', storage)
  assert.equal(restored.rows.length, 1)
  assert.equal(restored.profile(restored.rows[0].key), null)
  restored.dispose()
})

test('profiles respect baseline retention, removal, clearing and total capacity', async () => {
  const { session: s, run } = local()
  await run(setup({ id: 'first' }))
  s.pin(s.rows[0].key)
  for (let n = 2; n <= keep + 2; n++) await run(setup({ id: 'task-' + n }))
  assert.equal(s.rows.length, keep)
  assert.ok(s.profile(1))
  assert.equal(s.profile(2), null)
  assert.equal(s.profile(3), null)
  assert.ok(s.profile(4))
  s.remove(4)
  assert.equal(s.profile(4), null)
  s.clear()
  assert.equal(s.profile(1), null)
  assert.equal(s.profile(keep + 2), null)
  s.dispose()
})

test('overlapping prompts keep their clocks separate and stop tracing before reading history', async () => {
  const { session: s, run, send } = local()
  const j = setup({ id: 'slow-node' })
  const k = setup({ id: 'second-job', ms: 8000 })
  const saved = Object.getOwnPropertyDescriptor(performance, 'now')
  let now = 0
  try {
    Object.defineProperty(performance, 'now', { configurable: true, value: () => now })
    send(...j.messages[0])
    send('progress_state', { prompt_id: j.signal.id, nodes: active('4') })
    now = 1000
    send(...k.messages[0])
    send('progress_state', { prompt_id: k.signal.id, nodes: active('9') })
    now = 2000
    send('executing', 'other-node')
    send('progress_state', { prompt_id: 'private-foreign', nodes: active('5') })
    now = 9000
    const ready = run(k)
    now = 10000
    const later = run(j)
    now = 999999
    send('progress_state', { prompt_id: k.signal.id, nodes: active('5') })
    await Promise.all([ready, later])
    assert.deepEqual(s.profile(1).intervals, [{ stage: 'sample', ms: 10000 }])
    assert.deepEqual(s.profile(2).intervals, [{ stage: 'output', ms: 8000 }])
    assert.doesNotMatch(
      JSON.stringify([s.profile(1), s.profile(2)]),
      /slow-node|second-job|foreign|timestamp|other-node/,
    )
  } finally {
    s.dispose()
    if (saved) Object.defineProperty(performance, 'now', saved)
    else Reflect.deleteProperty(performance, 'now')
  }
})
