import test from 'node:test'
import assert from 'node:assert/strict'
import { demoA, demoB } from '../src/format.ts'
import { blank, clean, redact } from '../src/records.ts'
import { makeReport } from '../src/report.ts'
import { summarize, seconds, barHeight } from '../src/overview.ts'
const mixed = [
  demoA,
  { ...demoA, ms: 262501 },
  { ...blank, ms: 7890, status: 'oom' },
  { ...blank, status: 'cached' },
  { ...blank, ms: 450 },
  { ...blank, status: 'exported', files: 2, ms: 450000, kind: 'image' },
]
test('session timelines count each result once and do not turn stop or cache time into generation', () => {
  const s = summarize(mixed)
  assert.deepEqual(s, {
    counts: { sampled: 2, exported: 1, review: 1, cached: 1, stopped: 1 },
    checked: 0,
    sampleMs: 530901,
    exportMs: 450000,
    stoppedMs: 7890,
    peak: 268400,
  })
  assert.equal(barHeight(demoA, s.peak), 100)
  assert.equal(barHeight(mixed[2], s.peak), 0)
  assert.equal(barHeight(mixed[5], s.peak), 0)
  assert.equal(seconds(265450.5, 'zh'), '265.4505 秒')
})
test('printable report is fixed data without script, URLs, private graphs or media, oldest first', () => {
  const html = makeReport(
    mixed.map((r) => ({ ...r, filename: 'PRIVATE', prompt: '</style><script>alert(1)</script>' })),
    'en',
    false,
  )
  assert.match(html, /Median 265\.4505 s/)
  assert.match(html, /RTX 4060 Laptop/)
  assert.match(html, /530\.901 s/)
  assert(
    !/(?:<script|<img|<link|<meta[^>]+refresh|https?:|<a |PRIVATE|<iframe|<form|onload=|url\()/i.test(
      html,
    ),
  )
  assert.match(html, /default-src 'none'/)
  assert.equal((html.match(/<tr>/g) || []).length, 7)
  const body = html.split('<tbody>')[1]
  assert(body.indexOf('Media export') < body.indexOf('Cache reused'))
  assert(body.indexOf('262.501 s') < body.indexOf('268.4 s'))
  assert.match(body, /Stopped at 7\.89 s/)
  assert.doesNotMatch(body, /0\.45 s/)
})
test('hardware masking never merges distinct private groups and does not embed device values', () => {
  const others = [
    { ...demoA, device: '4090', vram: 24 },
    { ...demoA, device: '4090', vram: 24, ms: 22000 },
  ]
  const rows = [...mixed, ...others]
  const hidden = makeReport(rows, 'zh', true)
  assert.equal((hidden.match(/class="group"/g) || []).length, 2)
  assert.doesNotMatch(hidden, /RTX|4060|4090| GB|Laptop|~sampled/)
  assert.match(hidden, /分组在隐藏之前完成/)
  assert.doesNotMatch(
    makeReport(
      rows.map((r) => redact(r, true)),
      'en',
      false,
    ),
    /class="group"/,
  )
  assert.match(makeReport([demoA, demoB], 'en', false, true), /Sample data/)
  assert.throws(() => makeReport([], 'zh', true))
  assert.throws(() => makeReport(Array(31).fill(demoA), 'en', false))
  assert.throws(() => makeReport([{ ...clean(demoA), device: 'untrusted' }], 'zh', true))
})

test('report explains distinct repeat groups and whole-batch times in both languages', () => {
  // Same clip duration and GPU. Only system memory or the frame rate differs.
  const settings = [demoA, { ...demoA, ram: 64 }, { ...demoA, frames: 162, fps: 32 }]
  const rows = [
    ...settings.flatMap((r) => [r, { ...r, ms: r.ms + 1 }]),
    { ...demoA, files: 4, ms: 40000 },
  ]
  for (const lang of ['en', 'zh']) {
    const zh = lang === 'zh'
    const html = makeReport(rows, lang, false)
    const groups = [...html.matchAll(/<section class="group">([\s\S]*?)<\/section>/g)].map(
      (match) => match[1],
    )
    assert.equal(groups.length, 3)
    for (const { frames, fps, ram } of settings) {
      const fields = [
        frames + (zh ? ' 帧' : ' frames'),
        fps + (zh ? ' 帧/秒' : ' fps'),
        (zh ? '内存 ' : 'RAM ') + ram + ' GB',
      ]
      assert.equal(groups.filter((g) => fields.every((f) => g.includes(f))).length, 1)
    }
    const masked = makeReport(rows, lang, true)
    assert.doesNotMatch(masked, /RTX|4060|Laptop|\bRAM\b|\d+ GB/)
    assert.equal((masked.match(/class="group"/g) || []).length, 3)
    assert.ok(masked.includes(zh ? '162 帧' : '162 frames'))
    assert.ok(masked.includes(zh ? '32 帧/秒' : '32 fps'))
    for (const output of [html, masked]) {
      const first = output.split('<tbody>')[1].split('</tr>')[0]
      assert.ok(first.includes(zh ? '4 个文件' : '4 files'))
      assert.ok(first.includes(zh ? '40 秒' : '40 s'))
      assert.doesNotMatch(first, /Group \d|组 \d/)
    }
  }
})
