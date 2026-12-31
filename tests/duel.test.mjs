import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demoA } from '../src/format.ts'
import { redact } from '../src/records.ts'
import { describeDuel, difference, pickSeries, seriesFor } from '../src/duel.ts'

const runs = (times, fields = {}) => times.map((ms) => ({ ...demoA, ...fields, ms }))
const all = (...rows) => seriesFor(rows.flat())
const before = runs([1001, 1000])
const after = runs([500, 500, 1000], { steps: 30 })

test('group comparison keeps only complete, repeated, single-output sampling runs', () => {
  const unusable = [
    ...runs([100, 200], { status: 'failed' }),
    ...runs([0, 0], { status: 'cached' }),
    ...runs([200, 300], { files: 2 }),
    ...runs([200, 300], { device: 'unknown' }),
    ...runs([200, 300], { steps: 0 }),
    ...runs([200, 300], { device: 'not-in-codebook' }),
    ...runs([200, 300]).map((r) => redact(r, true)),
    ...runs([400], { steps: 12 }),
    null,
  ]
  assert.deepEqual(seriesFor(unusable), [])
  assert.equal(pickSeries(all(before, unusable)), null)
  assert.equal(pickSeries(all(before, after), []), null)
  assert.equal(pickSeries([], all(after)), null)
  const source = Object.freeze([...unusable, ...after, ...before].map(Object.freeze))
  const { a, b } = pickSeries(seriesFor(source))
  assert.deepEqual(a.times, [1000, 500, 500])
  assert.deepEqual(b.times, [1000, 1001])
  assert.equal(b.medianMs, 1000.5)
  assert.equal(a.count, 3)
  assert.deepEqual(
    seriesFor(source).map((s) => s.ordinal),
    [1, 2],
  )
})

test('the same settings in two files stay independent, including after swap', () => {
  const one = seriesFor(before, 1)
  const two = seriesFor([...after, ...runs([900, 800, 700])], 2)
  const { a, b } = pickSeries(one, two)
  assert.equal(a.source, 1)
  assert.equal(b.source, 2)
  assert.equal(b.ordinal, 2)
  assert.equal(a.sample.steps, b.sample.steps)
  assert.notEqual(a.key, b.key)
  const { a: second, b: first } = pickSeries(one, two, [b.key, a.key])
  assert.equal(second, b)
  assert.equal(first, a)
  const { report, change, note } = describeDuel(second, first, 'en', false)
  assert.match(report, /\| A · File 2 · Group 2 \| B · File 1 · Group 1 \|/)
  assert.match(report, /\| Runs \| 3 \| 2 \|/)
  assert.equal(change, '+0.2005 s (+25.1%)')
  assert.match(note, /settings match/i)
  assert.match(report, /No significance test/)
  assert.doesNotMatch(report, /faster|slower|speedup|significant improvement/i)
})

test('two files open on a matched pair when available and respect a deliberate mismatch', () => {
  const one = seriesFor([...after, ...before], 1)
  const two = seriesFor(runs([500, 100]), 2)
  const { a, b } = pickSeries(one, two)
  assert.equal(a.ordinal, 2)
  assert.equal(b.ordinal, 1)
  assert.equal(difference(a, b).comparable, true)
  const manual = pickSeries(one, two, [one[0].key, b.key])
  assert.equal(manual.a.ordinal, 1)
  assert.equal(difference(manual.a, manual.b).comparable, false)
})

test('selecting an arbitrary pair survives new arrivals and never duplicates a role', () => {
  const more = runs([13300, 15900], { cached: 5 })
  const [x, y, z] = all(more, before, after)
  const changed = all(
    runs([22500, 23600], { width: 640 }),
    runs([24000], { steps: 30 }),
    before,
    more,
    after,
  )
  const { a, b } = pickSeries(changed, undefined, [z.key, x.key])
  assert.equal(a.key, z.key)
  assert.deepEqual(a.times, [1000, 500, 500, 24000])
  assert.equal(b.key, x.key)
  assert.equal(b.ordinal, 4)
  const retained = pickSeries(all(before, after), undefined, [x.key, y.key])
  assert.equal(retained.a.key, z.key)
  assert.equal(retained.b.key, y.key)
  const pair = pickSeries(changed, undefined, [x.key, x.key])
  assert.notEqual(pair.a.key, pair.b.key)
})

test('descriptive differences use medians, include slow samples, and keep half a millisecond', () => {
  const [a, b] = all(runs([210000, 2001, 2000, 1200]), runs([2001, 2001], { steps: 21, ram: 16 }))
  const diff = difference(a, b)
  assert.deepEqual(diff.reasons, ['hardware', 'sampling'])
  assert.equal(diff.comparable, false)
  assert.equal(diff.deltaMs, 0.5)
  assert.equal(diff.overlap, true)
  assert.equal(difference(b, a).deltaMs, -0.5)
  const view = describeDuel(a, b, 'en', false)
  assert.equal(view.change, '+0.0005 s (<0.1%)')
  assert.match(view.report, /2\.0005 s/)
  assert.match(view.report, /1\.2 · 2 · 2\.001 · 210/)
  assert.deepEqual(
    view.fields.filter((f) => f.changed).map((f) => f.label),
    ['Hardware', 'Steps'],
  )
  assert.match(view.report, /Settings differ/)
  assert.doesNotMatch(view.report, /faster|slower|speedup/i)
  const [fast, slow] = all(runs([1000, 1000]), runs([2000, 2000], { steps: 21 }))
  assert.equal(difference(fast, slow).overlap, false)
  assert.equal(describeDuel(fast, slow, 'zh', false).change, '+1 秒 (+100%)')
  assert.equal(describeDuel(slow, fast, 'zh', false).change, '−1 秒 (−50%)')
  const [left, right] = all(runs([1, 1]), runs([1, 1], { cached: 5 }))
  assert.equal(describeDuel(left, right, 'zh', true).change, '0 秒 (0%)')
})

test('media types are not conflated and no directional change is reported', () => {
  const image = { kind: 'image', frames: 0, task: 'other', duration: 0, fps: 0 }
  const { a, b } = pickSeries(all(before, runs([5, 10], image)))
  const d = difference(a, b)
  assert.equal(d.deltaMs, null)
  assert.equal(d.percent, null)
  const view = describeDuel(a, b, 'zh', true)
  assert.equal(view.change, '')
  assert.equal(view.range, '')
  assert.match(view.report, /图片与视频/)
  assert.doesNotMatch(view.report, /%|中位数变化/)
  assert.deepEqual(
    view.fields.filter((f) => f.changed).map((f) => f.label),
    ['输出类型', '输入', '视频规格'],
  )
})

test('every grouping field can explain a mismatch even in a masked bilingual report', () => {
  const changes = {
    kind: 'image',
    family: 'wan21',
    task: 'ref',
    device: '5090',
    vram: 24,
    ram: 96,
    width: 648,
    height: 800,
    duration: 4.01,
    frames: 128,
    fps: 16.033,
    steps: 14,
    cached: 5,
    samplers: 2,
    confirmed: true,
    origin: 'file',
  }
  for (const [field, value] of Object.entries(changes)) {
    const [a, b] = all(before, runs([400, 700], { [field]: value }))
    for (const [left, right] of [
      [a, b],
      [b, a],
    ])
      for (const l of ['zh', 'en'])
        for (const hide of [true, false]) {
          const view = describeDuel(left, right, l, hide)
          assert(
            view.fields.some((f) => f.changed),
            field,
          )
          if (hide) assert.doesNotMatch(view.report, /GB|RTX/)
          assert.equal(view.change === '', field === 'kind')
        }
  }
})

test('reports redact both hardware sources without hiding a hardware mismatch', () => {
  const rows = Object.freeze(
    [...runs([7000, 7400], { device: '5090', vram: 32, ram: 64 }), ...runs([8800, 8200])].map((r) =>
      Object.freeze({ ...r, prompt: 'SECRET', seed: 732113, filename: 'PRIVATE-name.png' }),
    ),
  )
  const [a, b] = seriesFor(rows)
  const full = describeDuel(a, b, 'en', false).report
  assert.match(full, /RTX 5090 · 32 GB · RAM 64 GB/)
  assert.match(full, /RTX 4060 Laptop · 8 GB · RAM 32 GB/)
  assert.doesNotMatch(full, /732113|SECRET|PRIVATE/)
  for (const l of ['zh', 'en']) {
    const masked = describeDuel(a, b, l, true, true)
    assert.equal(masked.fields.filter((f) => f.changed).length, 1)
    assert.doesNotMatch(JSON.stringify(masked), /5090|4060|RTX|RAM|GB|732113|SECRET|PRIVATE|https?:/)
    assert.match(masked.report, l === 'zh' ? /示例数据/ : /Sample data/)
    assert.match(masked.report, l === 'zh' ? /两组硬件不同/ : /Hardware differs/)
    assert.doesNotMatch(masked.report, /加速|提速|speedup/i)
  }
  assert.equal(describeDuel(a, b, 'en', false).report, full)
})
