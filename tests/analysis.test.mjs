import { test } from 'node:test'
import assert from 'node:assert/strict'
import { analyze, compareEvidence, missingFields } from '../src/analysis.ts'
import { demoA, demoB } from '../src/format.ts'
import { bounds, clean, redact } from '../src/records.ts'

const video = (fields = {}) => clean({ ...demoA, family: 'wan22', ...fields })
const image = video({
  kind: 'image',
  family: 'sdxl',
  task: 'other',
  duration: 0,
  fps: 0,
  frames: 0,
})

test('repeat summaries keep source order and slow runs, including a fractional median', () => {
  const rows = Object.freeze(
    [
      video({ ms: 9000 }),
      image,
      video({ ms: 101 }),
      video({ ms: 8 }),
      { ...image, ms: 400 },
      video({ ms: 102 }),
      { ...image, ms: 40 },
      video({ steps: 8 }),
      video({ status: 'cached', ms: 0 }),
    ].map(Object.freeze),
  )
  assert.deepEqual(analyze(rows), {
    total: 9,
    eligible: 8,
    excluded: 1,
    singles: 1,
    groups: [
      { indices: [0, 2, 3, 5], count: 4, medianMs: 101.5, fastestMs: 8, slowestMs: 9000 },
      { indices: [1, 4, 6], count: 3, medianMs: 400, fastestMs: 40, slowestMs: image.ms },
    ],
  })
  assert.deepEqual(analyze([]), { total: 0, eligible: 0, excluded: 0, singles: 0, groups: [] })
})

test('a receipt alone is not a repeat and identical times remain distinct observations', () => {
  assert.equal(analyze([demoA]).singles, 1)
  assert.deepEqual(analyze([demoA, demoA]).groups, [
    { indices: [0, 1], count: 2, medianMs: demoA.ms, fastestMs: demoA.ms, slowestMs: demoA.ms },
  ])
})

test('a full session partitions its rows consistently with every pairwise check', () => {
  const options = [
    demoA,
    demoB,
    image,
    video({ origin: 'file', confirmed: true, frames: 0, fps: 0 }),
    video({ family: 'wan21' }),
    video({ status: 'failed' }),
    redact(video(), true),
    video({ steps: 0 }),
  ]
  const rows = Array.from({ length: 30 }, (_, i) =>
    i ? { ...options[i % options.length], ms: 1000 + i } : video({ steps: 100 }),
  )
  const { groups, eligible, excluded, singles } = analyze(rows)
  const seen = groups.flatMap((g) => g.indices)
  assert.equal(seen.length, new Set(seen).size)
  assert.equal(eligible + excluded, rows.length)
  assert.equal(singles, 1)
  assert.equal(seen.length + singles, eligible)
  rows.forEach((a, i) => {
    for (let j = i + 1; j < rows.length; j++) {
      const together = groups.some((g) => g.indices.includes(i) && g.indices.includes(j))
      assert.equal(compareEvidence(a, rows[j]).comparable, together)
    }
  })
})

test('grouping and A/B reasons describe the same observable conditions', () => {
  const first = video()
  for (const [field, value, reason] of [
    ['family', 'wan21', 'model'],
    ['family', 'wan', 'model'],
    ['task', 't2v', 'task'],
    ['device', '4060', 'hardware'],
    ['vram', 16, 'hardware'],
    ['ram', 64, 'hardware'],
    ['width', 480, 'size'],
    ['height', 832, 'size'],
    ['duration', 5.064, 'video'],
    ['frames', 82, 'video'],
    ['fps', 24, 'video'],
    ['steps', 8, 'sampling'],
    ['samplers', 2, 'sampling'],
    ['cached', 0, 'cache'],
    ['confirmed', true, 'evidence'],
    ['origin', 'edited', 'evidence'],
  ]) {
    const other = video({ [field]: value })
    assert.deepEqual(analyze([first, other]).groups, [], field)
    const pair = compareEvidence(first, other)
    assert.equal(pair.comparable, false, field)
    assert.deepEqual(pair.reasons, [reason], field)
  }
  const file = video({ origin: 'file', confirmed: true, frames: 0, fps: 0 })
  assert.equal(analyze([file, file, first, first]).groups.length, 2)
  const mixed = compareEvidence(image, first)
  assert.ok(mixed.reasons.includes('media'))
  assert.equal(mixed.percent, null)
  assert.equal(mixed.deltaMs, null)
})

test('skip incomplete, non-sampling and batch rows without reporting a zero time', () => {
  const good = video()
  const rows = [
    ...['review', 'failed', 'oom', 'cancelled'].map((status) => video({ status })),
    video({ status: 'cached', ms: 0 }),
    video({ status: 'exported', samplers: 0 }),
    video({ files: 2 }),
    video({ family: 'other' }),
    video({ device: 'unknown' }),
    redact(good, true),
    video({ task: 'other' }),
    video({ steps: 0 }),
    video({ width: 0 }),
    video({ height: 0 }),
    video({ duration: 0 }),
    { ...good, ms: Number.NaN },
    { ...good, ms: bounds.ms + 1 },
  ]
  assert.equal(analyze(rows).excluded, rows.length)
  for (const row of rows) {
    const claim = compareEvidence(row, good)
    assert.equal(claim.comparable, false)
    assert.equal(claim.deltaMs, null)
    assert.equal(claim.percent, null)
    assert.ok(claim.reasons.length > 0)
  }
  assert.deepEqual(compareEvidence(rows[0], rows[3]).reasons, ['not-sampled'])
  assert.deepEqual(compareEvidence(good, video({ files: 2 })).reasons, ['multiple-files'])
  assert.deepEqual(compareEvidence(good, redact(good, true)).reasons, ['incomplete'])
})

test('percent has an explicit baseline, preserves direction and never infers a cause', () => {
  const a = video({ ms: 3000 })
  const b = video({ ms: 2000 })
  assert.deepEqual(compareEvidence(a, b), {
    comparable: true,
    deltaMs: -1000,
    percent: -100000 / 3000,
    reasons: [],
  })
  assert.equal(compareEvidence(b, a).percent, 50)
  assert.equal(compareEvidence(a, a).percent, 0)
  const demo = compareEvidence(demoA, demoB)
  assert.equal(demo.comparable, false)
  assert.deepEqual(demo.reasons, ['sampling', 'cache'])
  assert.equal(demo.deltaMs, demoB.ms - demoA.ms)
  assert.ok(demo.percent < 0)
})

test('return only aggregate numbers, source indices and fixed reason codes', () => {
  const row = { ...demoA, prompt: 'secret', filename: 'private.png', raw: { seed: 12345678 } }
  const summary = analyze([row, demoA])
  assert.equal(summary.groups.length, 1)
  const pair = compareEvidence(row, { ...demoB, ram: 128 })
  assert.doesNotMatch(JSON.stringify({ summary, pair }), /secret|private|12345678|4060l|wan|128/)
})
test('ungrouped receipts explain every missing field without requiring FPS or image duration', () => {
  const incomplete = video({
    device: 'unknown',
    family: 'other',
    width: 0,
    steps: 0,
    task: 'other',
    duration: 0,
  })
  assert.deepEqual(missingFields(incomplete), ['device', 'model', 'size', 'steps', 'length', 'input'])
  assert.deepEqual(missingFields(redact(image, true)), ['hidden'])
  assert.deepEqual(missingFields(image), [])
  assert.deepEqual(missingFields(video({ fps: 0, frames: 0, origin: 'file' })), [])
})
