import test from 'node:test'
import assert from 'node:assert/strict'
import { demoA } from '../src/format.ts'
import { bounds, clean, redact } from '../src/records.ts'
import { repeatMarkdown } from '../src/repeatText.ts'

const video = (ms, changes = {}) => clean({ ...demoA, family: 'wan22', ms, cached: 0, ...changes })

test('repeat Markdown preserves chronology, outliers and exact half-millisecond medians', () => {
  const rows = Object.freeze([102, 9000, 8, 101].map((ms) => Object.freeze(video(ms))))
  const report = repeatMarkdown(rows, 'en', false)
  assert.match(report, /Self-reported/)
  assert.match(report, /Wan 2\.2 · Image to video/)
  assert.match(report, /832 × 480 · 5\.063s · 81 frames · 16 fps/)
  assert.match(report, /\| Device \| RTX 4060 Laptop · 8 GB · System RAM 32 GB \|/)
  assert.match(report, /\| Steps \| 20 \|/)
  assert.match(report, /\| Samplers \| 1 \|/)
  assert.match(report, /\| Cache hits \| 0 \|/)
  assert.match(report, /\| Samples \| 4 \|/)
  assert.match(report, /\| Median \| 0\.1015 s \|/)
  assert.match(report, /\| Range \| 0\.008–9 s \|/)
  assert.match(report, /oldest first\*\* 0\.101 · 0\.008 · 9 · 0\.102/)
  assert.match(report, /workflows and cached nodes may differ/)
  assert.doesNotMatch(report, /[\u4e00-\u9fff]|https?:\/\//)
})

test('Chinese repeat reports retain ties and distinguish verified video metadata from unknown FPS', () => {
  const rows = [1000, 123456, 1000].map((ms) =>
    video(ms, { origin: 'file', confirmed: true, frames: 0, fps: 0 }),
  )
  const report = repeatMarkdown(rows, 'zh', true)
  assert.match(report, /复测.*用户自报/)
  assert.match(report, /图生视频/)
  assert.match(report, /832 × 480 · 5\.063 秒/)
  assert.match(report, /文件信息 · 已核对/)
  assert.match(report, /设备已隐藏/)
  assert.match(report, /\| 用时中位数 \| 1 秒 \|/)
  assert.match(report, /1 · 123\.456 · 1/)
  assert.match(report, /工作流.*缓存.*可能不同/)
  assert.doesNotMatch(report, /Self-reported|frames|fps|帧|https?:\/\//)
})

test('device hiding applies to all hardware fields, and arbitrary metadata never enters the text', () => {
  const extra = {
    prompt: 'private | [link](https://example.invalid)',
    file: 'secret.mp4',
    seed: 12345678,
  }
  const rows = [
    { ...video(1), ...extra },
    { ...video(2), ...extra },
  ]
  for (const lang of ['en', 'zh']) {
    const shown = repeatMarkdown(rows, lang, false)
    const hidden = repeatMarkdown(rows, lang, true)
    assert.match(shown, /RTX 4060 Laptop/)
    assert.match(hidden, /0\.0015/)
    assert.doesNotMatch(hidden, /RTX|4060|Laptop|GB|内存|RAM/)
    for (const body of [shown, hidden])
      assert.doesNotMatch(body, /private|secret|\.mp4|12345678|https?:|#v1=|example\.invalid/)
  }
  assert.equal(rows[0].device, '4060l')
})

test('rejects empty, single, mixed, incomplete and partially invalid selections before hiding', () => {
  const row = video(900)
  const other = video(1100, { device: '4090', vram: 24 })
  const rows = [row, video(1000)]
  for (const selection of [
    [],
    [row],
    [row, other],
    [row, other, row, other],
    [...rows, other],
    [...rows, video(100, { cached: 1 })],
    [...rows, video(200, { steps: 0 })],
    [...rows, video(200, { duration: 0 })],
    [...rows, video(200, { files: 2 })],
    [...rows, redact(row, true)],
    [...rows, { ...row, status: 'failed' }],
    [...rows, { ...row, status: 'cached', ms: 0 }],
    [...rows, { ...row, ms: 0 }],
    [...rows, { ...row, ms: NaN }],
    [...rows, { ...row, device: 'private | field' }],
  ]) {
    for (const hide of [true, false]) assert.equal(repeatMarkdown(selection, 'en', hide), null)
  }
})

test('image groups omit video data and keep the slowest permitted times in seconds', () => {
  const image = { kind: 'image', task: 'other', family: 'sdxl', frames: 0, fps: 0, duration: 0 }
  const rows = [video(bounds.ms, image), video(bounds.ms - 1, image)]
  const report = repeatMarkdown(rows, 'en', true)
  assert.match(report, /832 × 480 · Image/)
  assert.doesNotMatch(report, /frames|fps|video/i)
  assert.match(report, /604799\.9995 s/)
  assert.match(report, /604799\.999 · 604800/)
})
