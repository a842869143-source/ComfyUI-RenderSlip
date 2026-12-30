import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate as settle } from 'node:timers/promises'
import { analyze } from '../src/analysis.ts'
import { demoA, demoB } from '../src/format.ts'
import {
  alignedWindow,
  emptyQuery,
  entries,
  filterRows,
  firstAndLast,
  journalLimit,
  limit,
  readJournal,
  writeJournal,
} from '../src/journal.ts'
import { clean, pack, redact } from '../src/records.ts'
import { keep, Session } from '../src/session.ts'
import { job, stats } from './fixtures.mjs'

const key = 'renderslip.session.v1'
const cached = clean({ ...demoA, status: 'cached', ms: 0 })
const exported = clean({ ...demoA, status: 'exported', samplers: 0, ms: 1 })
const checked = clean({ ...demoA, family: 'wan22', confirmed: true })
const image = clean({
  ...demoA,
  kind: 'image',
  task: 'other',
  family: 'sdxl',
  frames: 0,
  fps: 0,
  duration: 0,
})
const stopped = ['failed', 'oom', 'cancelled'].map((status) => clean({ ...demoA, status, ms: 5 }))
const review = clean({ ...demoA, status: 'review' })
const times = (rows) => rows.map((e) => e.slip.ms)

function setup(t, initial) {
  const tab = new Map([[key, JSON.stringify(initial)]])
  const storage = {
    getItem: (k) => tab.get(k),
    setItem: (k, v) => tab.set(k, v),
    removeItem: (k) => tab.delete(k),
  }
  const pending = new Map()
  const api = Object.assign(new EventTarget(), {
    clientId: 'tab1',
    async fetchApi(path) {
      return Response.json(path === '/system_stats' ? stats : await pending.get(path))
    },
  })
  const open = () => {
    const s = new Session(api, 'en', storage)
    t.after(() => s.dispose())
    return s
  }
  async function send(ms, gate) {
    const j = job({ id: 'private-' + ms, ms })
    pending.set('/history/' + j.signal.id, gate ? gate.then(() => j.data) : j.data)
    for (const [type, detail] of j.messages) api.dispatchEvent(new CustomEvent(type, { detail }))
    await settle()
  }
  return { open, send, saved: () => JSON.parse(tab.get(key)) }
}

test('a pin owns one slot across queue arrivals and reloads, until unpinned', async (t) => {
  assert.equal(keep, 30)
  assert.equal(keep, limit)
  const { open, send, saved } = setup(t)
  const s = open()
  await send(1)
  s.pin(s.rows[0].key)
  for (let ms = 2; ms <= 35; ms++) await send(ms)
  assert.deepEqual(times(s.rows), [...Array.from({ length: 29 }, (_, i) => 35 - i), 1])
  assert.equal(s.baseline, s.rows.at(-1).key)
  assert.equal(saved().baseline, 29)
  assert.doesNotMatch(JSON.stringify(saved()), /private|secret|77336778|timestamp|filename/i)
  s.dispose()
  const restored = open()
  await send(36)
  assert.equal(restored.rows.length, keep)
  assert.equal(restored.baseline, restored.rows.at(-1).key)
  assert.equal(restored.rows.at(-1).slip.ms, 1)
  restored.pin(null)
  await send(37)
  assert.equal(restored.baseline, null)
  assert.deepEqual(
    times(restored.rows),
    Array.from({ length: 30 }, (_, i) => 37 - i),
  )
})

test('a late history response never moves the baseline or reorders starts', async (t) => {
  const { open, send, saved } = setup(t)
  const s = open()
  const gate = Promise.withResolvers()
  await send(100, gate.promise)
  await send(200)
  assert.equal(s.count, 1)
  s.pin(s.rows[0].key)
  const pin = s.baseline
  await send(300)
  gate.resolve()
  await settle()
  assert.deepEqual(times(s.rows), [300, 200, 100])
  assert.equal(s.baseline, pin)
  assert.equal(saved().baseline, 1)
  s.remove(s.rows[0].key)
  assert.equal(s.baseline, pin)
  assert.equal(saved().baseline, 0)
  s.remove(pin)
  assert.equal(s.baseline, null)
  assert.deepEqual(times(s.rows), [100])
  s.dispose()
  assert.equal(open().baseline, null)
})

test('clear forgets the pin and in-flight receipts but continues recording new jobs', async (t) => {
  const { open, send, saved } = setup(t, {
    rows: [pack(checked)],
    baseline: 0,
    lang: 'zh',
    hide: true,
  })
  const s = open()
  const gate = Promise.withResolvers()
  await send(101, gate.promise)
  assert.notEqual(s.baseline, null)
  assert.equal(s.live.phase, 'finalizing')
  s.clear()
  gate.resolve()
  await settle()
  assert.deepEqual(s.rows, [])
  assert.equal(s.baseline, null)
  assert.equal(s.live, null)
  assert.deepEqual(saved().rows, [])
  assert.equal(saved().lang, 'zh')
  assert.equal(saved().hide, true)
  await send(102)
  assert.deepEqual(times(s.rows), [102])
})

test('restore skips invalid legacy rows without shifting the pin onto a different receipt', (t) => {
  const rows = [null, pack(demoA), {}, pack(demoB), pack(cached), 'invalid']
  for (const baseline of [undefined, null, 0, 2, 4, 5, 99, '3']) {
    const s = setup(t, { rows, baseline }).open()
    assert.equal(s.baseline, null)
    assert.deepEqual(times(s.rows), [demoA.ms, demoB.ms, 0])
  }
  const { open, saved } = setup(t, { rows, baseline: 3 })
  const s = open()
  const pin = s.rows[1].key
  assert.equal(s.baseline, pin)
  s.pin(s.rows[2].key)
  s.pin(999)
  assert.equal(s.baseline, pin)
  s.update(pin, checked)
  assert.equal(saved().baseline, 1)
  assert.deepEqual(saved().rows, [pack(demoA), pack(checked), pack(cached)])
  s.update(pin, stopped[1])
  assert.equal(s.baseline, null)
  s.dispose()
  assert.equal(open().baseline, null)
})

test('identical receipts are pinned by position and an invalid baseline never spills past 30', (t) => {
  const rows = Array.from({ length: limit + 1 }, () => pack(demoA))
  const { open, saved } = setup(t, { rows, baseline: limit })
  const s = open()
  assert.equal(s.rows.length, limit)
  assert.equal(s.baseline, null)
  s.pin(s.rows[7].key)
  s.remove(s.rows[0].key)
  assert.equal(saved().baseline, 6)
  s.dispose()
  const next = open()
  assert.equal(next.baseline, next.rows[6].key)
  next.pin(next.rows[1].key)
  assert.equal(saved().baseline, 1)
})

test('archive round-trips every status, preserves newest first and strips private fields', () => {
  const runs = [checked, cached, exported, review, image, ...stopped]
  const full = Array.from({ length: limit }, (_, i) => runs[i % runs.length])
  const raw = writeJournal(
    full.map((r) => ({ ...r, prompt: 'secret', filename: 'private' })),
    false,
  )
  assert.deepEqual(JSON.parse(raw), { schema: 'renderslip-session/v1', runs: full.map(pack) })
  assert.deepEqual(readJournal(raw), full)
  const hidden = writeJournal(full, true)
  assert.deepEqual(
    readJournal(hidden),
    full.map((r) => redact(r, true)),
  )
  assert.doesNotMatch(hidden, /4060l|private|secret/)
  assert.equal(checked.device, '4060l')
  assert.throws(() => writeJournal([], false))
  assert.throws(() => writeJournal([...full, checked], false))
})

test('archive import is all-or-nothing and accepts only the fixed schema and canonical wires', () => {
  const wire = pack(checked)
  const valid = { schema: 'renderslip-session/v1', runs: [wire] }
  for (const raw of [
    '',
    'plain text',
    '{',
    '[]',
    JSON.stringify(valid).padEnd(journalLimit + 1),
    JSON.stringify({ ...valid, schema: 'renderslip-capture/v1' }),
    JSON.stringify({ ...valid, prompt: 'do not import arbitrary text' }),
    JSON.stringify({ ...valid, runs: [] }),
    JSON.stringify({ ...valid, runs: Array(limit + 1).fill(wire) }),
    ...[null, 'private', checked, wire + '~path', wire.replace('4060l', 'hidden')].map((bad) =>
      JSON.stringify({ ...valid, runs: [wire, bad] }),
    ),
  ])
    assert.equal(readJournal(raw), null)
})

test('search understands both locales, full-width text and alternative dimension separators', () => {
  const rows = entries([checked, image, cached, ...stopped])
  for (const text of [
    '  WAN   2.2  RTX 4060   832 x 480 ',
    '８３２×４８０ 图生视频 含采样 2.2',
    '832*480   i2v  4060L  Wan22',
    'Image to video 2.2 20 steps',
  ])
    assert.deepEqual(filterRows(rows, { ...emptyQuery, text }), [rows[0]], text)
  assert.deepEqual(filterRows(rows, { ...emptyQuery, text: 'SDXL 图片' }), [rows[1]])
  assert.deepEqual(filterRows(rows, { ...emptyQuery, text: '内存不足' }), [rows[4]])
  assert.deepEqual(filterRows(rows, { ...emptyQuery, text: 'wan 2.2', filter: 'image' }), [])
  const hidden = entries([redact(checked, true)])
  assert.deepEqual(filterRows(hidden, { ...emptyQuery, text: '4060' }), [])
  const withExtra = entries([{ ...checked, prompt: 'private', path: 'secret.png' }])
  assert.deepEqual(filterRows(withExtra, { ...emptyQuery, text: 'private' }), [])
  assert.deepEqual(filterRows(withExtra, { ...emptyQuery, text: 'secret' }), [])
})

test('compact labels match within a field but never across two unrelated fields', () => {
  const other = clean({ ...demoB, device: '4090', vram: 24 })
  const rows = entries([checked, other])
  for (const text of ['Wan2.2', 'RTX4060', '20步', 'Wan2.2  RTX4060  20步'])
    assert.deepEqual(filterRows(rows, { ...emptyQuery, text }), [rows[0]], text)
  assert.deepEqual(filterRows(rows, { ...emptyQuery, text: 'Wan2.2RTX4060' }), [])
})

test('filters separate results and fastest order ranks only sampled times, stably', () => {
  const rows = Object.freeze(entries([cached, checked, exported, demoB, image, ...stopped, review]))
  const pick = (filter, sort = 'recent') =>
    filterRows(rows, { ...emptyQuery, filter, sort }).map((r) => rows.indexOf(r))
  assert.deepEqual(pick('sampled'), [1, 3, 4])
  assert.deepEqual(pick('checked'), [1])
  assert.deepEqual(pick('video'), [0, 1, 2, 3, 5, 6, 7, 8])
  assert.deepEqual(pick('image'), [4])
  assert.deepEqual(pick('exported'), [2])
  assert.deepEqual(pick('cached'), [0])
  assert.deepEqual(pick('review'), [8])
  assert.deepEqual(pick('stopped', 'oldest'), [7, 6, 5])
  assert.deepEqual(pick('all', 'fastest'), [3, 1, 4, 0, 2, 5, 6, 7, 8])
  assert.deepEqual(pick('all'), [0, 1, 2, 3, 4, 5, 6, 7, 8])
})

test('repeat plots compare the oldest to the newest matching run regardless of list sorting', () => {
  const repeat = (ms) => clean({ ...checked, ms })
  const rows = entries([image, repeat(800), exported, repeat(600), cached, repeat(700)])
  for (const sort of ['recent', 'fastest', 'oldest']) {
    const set = alignedWindow(rows, { ...emptyQuery, text: 'Wan', sort })
    assert.deepEqual(times(set), [800, 1, 600, 0, 700])
    const { groups } = analyze(set.map((r) => r.slip))
    assert.equal(groups.length, 1)
    const pair = firstAndLast(set, groups[0].indices)
    assert.deepEqual(times(pair), [700, 800])
  }
  for (const indices of [[], [1], [1, 1], [1, 2], [1, 4], [-1, 1], [1, 6]])
    assert.equal(firstAndLast(rows, indices), null)
})
