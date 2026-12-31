import test from 'node:test'
import assert from 'node:assert/strict'
import { demoA, demoB } from '../src/format.ts'
import { site, bounds, clean, pack, redact, shareURL } from '../src/records.ts'
import { writeJournal } from '../src/journal.ts'
import {
  groupHash,
  groupURL,
  readGroupLink,
  decodeGroup,
  readSeriesFile,
  canGroup,
} from '../src/seriesLink.ts'

const valid = [demoA, { ...demoA, ms: 1 }, { ...demoA, ms: bounds.ms }]
test('repeat links retain order and every normalized field across supported lengths', () => {
  for (const size of [2, 3, 12, 30]) {
    const rows = Array.from({ length: size }, (_, i) => ({
      ...valid[i % 3],
      ms: bounds.ms - i,
      height: 16384,
      width: 16384,
      cached: 50000,
      steps: 10000,
    }))
    const href = groupURL(rows, 'zh')
    assert(href.startsWith(site + '?lang=zh#g1='))
    assert(href.length < 600)
    assert.deepEqual(readGroupLink(href), rows)
    assert.deepEqual(decodeGroup(new URL(href).hash), rows)
    assert.deepEqual(readSeriesFile('  ' + href + '\n'), rows)
  }
  assert.deepEqual(readSeriesFile(writeJournal(valid, false)), valid)
  assert.deepEqual(readGroupLink(site + groupHash(valid)), valid)
  assert.deepEqual(readGroupLink(groupURL(valid, 'en')), valid)
  assert.equal(canGroup(valid), true)
})
test('non-canonical, foreign and truncated repeat links are refused, never fetched', () => {
  const prefix = '#g1=' + pack(demoA) + '!'
  for (const x of [
    '',
    '1.2',
    '-1',
    '0',
    '01',
    '1e4',
    '%31',
    '3!',
    '10!!3',
    '1x',
    '123\n',
    '999999999',
    '3!'.repeat(29) + '5',
    '6'.repeat(2000),
  ]) {
    assert.equal(decodeGroup(prefix + x), null)
  }
  for (const raw of [
    'https://malicious.invalid/' + groupHash(valid),
    site + '?x=abc' + groupHash(valid),
    site + 'x' + groupHash(valid),
    site + '../ComfyUI-RenderSlip/' + groupHash(valid),
    shareURL([demoA], 'en'),
    '#repeats',
    prefix + '5?lang=en',
  ])
    assert.equal(readGroupLink(raw), null)
})
test('a shared series needs two or more compatible rows with visible hardware', () => {
  const bad = [
    [demoA],
    [],
    [demoA, demoB],
    Array(31).fill(demoA),
    valid.map((r) => redact(r, true)),
    [demoA, { ...demoA, family: 'other' }],
    [demoA, { ...demoA, ms: 0 }],
    [demoA, { ...demoA, confirmed: true }],
    [demoA, { ...demoA, status: 'oom' }],
  ]
  for (const rows of bad) assert.equal(groupURL(rows, 'en'), null)
  assert.equal(decodeGroup('#g1=' + pack(redact(demoA, true)) + '!20'), null)
  assert.equal(decodeGroup('#g1=' + pack({ ...demoA, device: 'unknown' }) + '!20'), null)
  assert.equal(
    groupHash(valid.map((r) => ({ ...r, raw: 'PRIVATE', path: 'LOCAL', prompt: 'SECRET' }))),
    groupHash(valid.map(clean)),
  )
})
