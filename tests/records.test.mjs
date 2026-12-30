import { readJournal, writeJournal } from '../src/journal.ts'
import { csv } from '../src/csv.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  blank,
  bounds,
  canShare,
  clean,
  decodeURL,
  hardware,
  pack,
  platformMemory,
  platformURL,
  receiptJSON,
  redact,
  shareURL,
  site,
  supported,
  toPlatform,
  unpack,
} from '../src/records.ts'
import {
  clipboardText,
  clockText,
  delta,
  demoA,
  demoB,
  linkFor,
  readReceipt,
  readShared,
} from '../src/format.ts'
import { withMedia } from '../src/media.ts'

test('canonical wire format round-trips multilingual links, paired JSON, and pasted links', () => {
  for (const rows of [[demoA], [demoA, demoB]]) {
    for (const l of ['en', 'zh']) {
      const url = shareURL(rows, l)
      assert.deepEqual(decodeURL(new URL(url).hash), rows)
      assert.deepEqual(readShared('  ' + url + '\n'), rows)
      assert.deepEqual(readShared(new URL(url).hash), rows)
      assert.deepEqual(readShared(receiptJSON(rows)), rows)
      assert.match(clipboardText(rows, l, false), /RTX 4060 Laptop/)
      assert.ok(url.length < 460)
    }
  }
})
test('no arbitrary keys or strings reach a receipt, even from imported JSON', () => {
  const bogus = { ...demoA, prompt: 'private', path: 'private', metadata: { raw: 'never send' } }
  assert.deepEqual(clean(bogus), demoA)
  const out = receiptJSON([bogus])
  assert.doesNotMatch(out, /private|metadata|never send/)
  assert.deepEqual(readReceipt(JSON.stringify({ schema: 'renderslip-capture/v1', runs: [bogus] })), [
    demoA,
  ])
  for (const diff of [
    { status: '<script>' },
    { device: 'constructor' },
    { family: 'toString' },
    { vram: -2 },
    { frames: 1.1 },
    { duration: 1.1111 },
    { steps: '2' },
    { task: 'secret' },
    { origin: 'hidden' },
    { fps: Number.NaN },
    { confirmed: 1 },
    { samplers: 0 },
    { files: 0 },
    { ms: 0 },
  ]) {
    assert.throws(() => pack({ ...demoA, ...diff }))
  }
})
test('privacy toggle strips all three hardware fields from URL, text, JSON and platform payload', () => {
  const hidden = redact({ ...demoA, confirmed: true }, true)
  assert.equal(hidden.device, 'hidden')
  assert.equal(hidden.vram, 0)
  assert.equal(hidden.ram, 0)
  assert.equal(toPlatform(hidden), null)
  for (const v of [
    shareURL([hidden], 'zh'),
    receiptJSON([hidden]),
    clipboardText([hidden], 'en', false),
  ]) {
    assert.doesNotMatch(v, /4060|32 GB|8 GB|RTX/)
  }
  assert.equal(redact(hidden, false).device, 'hidden')
  assert.equal(demoA.device, '4060l')
})
test('reject malformed, oversized, unsupported and noncanonical share payloads', () => {
  const wire = pack(demoA)
  for (const s of [
    '',
    null,
    '__proto__',
    wire + '~1',
    wire.replace('268400', '0268400'),
    wire.replace('81', '8e1'),
    wire.replace('4060l', 'evil'),
    wire.repeat(4),
  ]) {
    assert.equal(unpack(s), null)
  }
  for (const raw of [
    '#v2=' + wire,
    '#v1=' + wire + '!',
    '#v1=' + wire + '!' + wire + '!' + wire,
    '#v1=' + pack(blank),
    site + '#demo',
    'https://elsewhere.test/#v1=' + wire,
    site + '../evil/#v1=' + wire,
    '#v1=%00',
    site + '#v1=' + wire + '?secret=1',
  ]) {
    assert.equal(readShared(raw), null, raw.slice(0, 55))
  }
  for (const raw of [
    '{}',
    '{',
    'x'.repeat(17000),
    '{"schema":"renderslip/v1"}',
    JSON.stringify({ schema: 'renderslip-capture/v1', runs: [blank] }),
  ]) {
    assert.equal(readReceipt(raw), null)
  }
  for (const rows of [[], [demoA, demoB, demoA], [blank]]) {
    assert.throws(() => shareURL(rows, 'en'))
    assert.throws(() => receiptJSON(rows))
  }
})
test('maximal numeric receipt is bounded and canonical', () => {
  const row = clean({ ...demoA, ...bounds })
  assert.deepEqual(unpack(pack(row)), row)
  assert.ok(decodeURL(new URL(shareURL([row, row], 'en')).hash))
  for (const key of Object.keys(bounds))
    assert.throws(() => clean({ ...row, [key]: bounds[key] + 1 }))
})
test('the demo uses a different URL namespace from real receipts', () => {
  assert.equal(linkFor([demoA], 'en', true), site + '?lang=en#demo')
  assert.equal(linkFor([demoA, demoB], 'zh', true), site + '?lang=zh#compare')
  assert.doesNotMatch(clipboardText([demoA], 'en', true), /#v1=/)
  assert.match(clipboardText([demoA], 'zh', true), /示例/)
})
test('a media probe clears estimates and author confirmation but cannot change measured fields', () => {
  const row = withMedia(
    { ...demoA, confirmed: true },
    { width: 1280, height: 720, duration: 4.87522, device: '3090', ms: 123 },
  )
  assert.equal(row.ms, demoA.ms)
  assert.equal(row.device, demoA.device)
  assert.equal(row.frames, 0)
  assert.equal(row.fps, 0)
  assert.equal(row.origin, 'file')
  assert.equal(row.duration, 4.875)
  assert.equal(row.confirmed, false)
  assert.throws(() => withMedia(demoA, { width: 4, height: 4, duration: Infinity }))
  assert.throws(() => withMedia(demoA, { width: 0, height: 5, duration: 1 }))
})
test('RenderSlip handoff requires an eligible checked single video and exact supported hardware', () => {
  assert.equal(toPlatform(demoA), null)
  assert.equal(Object.keys(supported).length, 46)
  for (const device of Object.keys(supported)) {
    const row = {
      ...demoA,
      family: 'wan22',
      device,
      vram: platformMemory[device] || 0,
      confirmed: true,
    }
    const data = toPlatform(row)
    assert.equal(data.schema, 'renderslip/v1')
    assert.equal(data.run.gpu, device)
    assert.equal(data.run.seconds, 268.4)
    assert.equal(data.run.timing, 'exec')
    assert.equal(data.run.peak, 0)
    assert.equal(data.run.load, 'unknown')
    assert.match(platformURL(row, 'zh'), /renderslip\/\?lang=zh#s1=/)
  }
  for (const device of Object.keys(hardware).filter((k) => !Object.hasOwn(supported, k)))
    assert.equal(toPlatform({ ...demoA, family: 'wan22', device, confirmed: true }), null)
  for (const diff of [
    { kind: 'image' },
    { files: 2 },
    { family: 'sd' },
    { vram: 16 },
    { device: '3060', vram: 8 },
    { duration: 0 },
    { height: 0 },
    { width: 0 },
  ]) {
    assert.equal(toPlatform({ ...demoA, family: 'wan22', confirmed: true, ...diff }), null)
  }
})
test('no A/B timing delta for incompatible execution types, non-timed results or demo cache hits', () => {
  assert.equal(delta([demoA, demoB], 'en'), 'B took 1m 27s less')
  assert.equal(delta([demoB, demoA], 'zh'), 'B 多用 1 分 27 秒')
  for (const diff of [
    { status: 'exported', samplers: 0 },
    { status: 'oom' },
    { kind: 'image' },
    { status: 'cancelled' },
  ]) {
    assert.equal(delta([demoA, { ...demoB, ...diff }], 'en'), '')
  }
  assert.equal(canShare({ ...demoA, status: 'cached', ms: 0 }), false)
  assert.equal(clockText(3661999), '1:01:01')
  assert.equal(clockText(1), '0.001s')
})
test('CSV keeps chronological order, hardware redaction and non-sampling times out of sampled values', () => {
  const rows = [
    { ...demoB, status: 'review' },
    { ...demoA, status: 'cached', ms: 0 },
    { ...demoA, status: 'failed', ms: 9 },
    { ...demoB, status: 'exported', samplers: 0 },
    { ...demoA, prompt: '=private()' },
  ]
  const out = csv(rows, true)
  assert.doesNotMatch(out, /private|4060|Laptop|RTX|prompt/)
  const [header, ...values] = out
    .trim()
    .split('\r\n')
    .map((line) => line.replaceAll('"', '').split(','))
  assert.ok(values.every((v) => v.length === header.length))
  assert.deepEqual(
    values.map((row) => row.slice(3, 6)),
    [
      ['268400', '', ''],
      ['', '181350', ''],
      ['', '', '9'],
      ['', '', ''],
      ['', '', ''],
    ],
  )
  assert.equal(values[0][8], 'Hidden')
  assert.equal(values[0][9], '')
  assert.equal(values[0][10], '')
  assert.match(csv(rows, false), /RTX 4060 Laptop/)
})
test('legacy generic Wan and Wan 2.1 remain shareable without turning into a Wan 2.2 submission', () => {
  for (const family of ['wan', 'wan21']) {
    const row = { ...demoA, confirmed: true, family }
    assert.equal(unpack(pack(row)).family, family)
    assert.equal(platformURL(row, 'en'), null)
    assert.equal(toPlatform(row), null)
    assert.equal(readShared(shareURL([row], 'zh'))[0].family, family)
  }
  assert.equal(toPlatform({ ...demoA, confirmed: true, family: 'wan22' }).run.family, 'wan')
  assert.equal(toPlatform({ ...demoA, confirmed: false, family: 'wan22' }), null)
})

test('every catalog device round-trips in tab storage, shared links and session backups', () => {
  for (const device of Object.keys(hardware)) {
    const row = clean({ ...demoA, device, vram: platformMemory[device] || 0 })
    assert.deepEqual(unpack(pack(row)), row, device)
    assert.deepEqual(readShared(shareURL([row], 'zh')), [row], device)
    assert.deepEqual(readJournal(writeJournal([row], false)), [row], device)
  }
  assert.equal(unpack(pack(demoA).replace('4060l', 'not-a-device')), null)
  assert.equal(delta([demoA, { ...demoB, files: 3 }], 'en'), '')
})
