import { test } from 'node:test'
import assert from 'node:assert/strict'
import { previewPNG } from '../src/art.ts'
import { demoA, demoB, readShared } from '../src/format.ts'
import { blank, clean, redact, shareURL } from '../src/records.ts'
import { markdown } from '../src/shareText.ts'

function lastLink(body) {
  return body.trim().match(/\]\((https:\/\/[^)]+)\)$/)?.[1]
}

test('English and Chinese Markdown tables keep exact seconds, pair order and a working receipt link', () => {
  const a = clean({ ...demoA, ms: 61789, family: 'wan22', confirmed: true, origin: 'file' })
  const b = clean({ ...demoB, ms: 61788, family: 'wan21' })
  for (const lang of ['en', 'zh']) {
    for (const rows of [[a], [a, b], [b, a]]) {
      const body = markdown(rows, lang)
      const link = lastLink(body)
      assert.equal(link, shareURL(rows, lang))
      assert.deepEqual(readShared(link), rows)
      assert.match(body, lang === 'zh' ? /用户自报/ : /Self-reported/)
      assert.match(body, lang === 'zh' ? /61\.789 秒/ : /61\.789 s/)
      assert.match(body, lang === 'zh' ? /已核对/ : /Checked/)
      const table = body.split('\n').filter((line) => line.startsWith('|'))
      assert.ok(table.length > 5)
      assert.ok(table.every((row) => row.split('|').length === 3 + rows.length))
      if (rows.length === 2) {
        assert.match(table[0], /\| A \| B \|$/)
        const times = table.find((row) => row.includes('61.789'))
        assert.ok(times.includes('61.788'))
        assert.equal(times.indexOf('61.789') < times.indexOf('61.788'), rows[0] === a)
      }
    }
  }
})

test('hidden hardware and unrecognized data stay out of the whole Markdown message', () => {
  const row = { ...demoA, prompt: 'private | [link](https://example.invalid/)', filename: 'test.mp4' }
  assert.doesNotMatch(markdown([row], 'en'), /private|example\.invalid|test\.mp4/)
  const rows = [row, demoB].map((r) => redact(r, true))
  for (const l of ['en', 'zh']) {
    const body = markdown(rows, l)
    assert.doesNotMatch(body, /RTX|4060|Laptop|32 GB|8 GB|private|example\.invalid|test\.mp4/i)
    assert.deepEqual(readShared(lastLink(body)), rows)
    assert.match(body, l === 'zh' ? /设备已隐藏/ : /Device hidden/)
  }
  assert.throws(() => markdown([{ ...demoA, device: 'fake | column' }], 'en'))
})

test('only successful results use the elapsed row and failures never become speedups', () => {
  const oom = clean({ ...blank, status: 'oom', ms: 12345 })
  const body = markdown([oom, demoA], 'en')
  assert.match(body, /\| Until stopped \| 12\.345 s \| — \|/)
  assert.match(body, /\| Elapsed \| — \| /)
  assert.doesNotMatch(body, /B took|Equal elapsed/)
  assert.doesNotMatch(markdown([oom], 'zh'), /执行用时|工作流推断/)
  assert.match(markdown([oom], 'zh'), /内存不足/)
  assert.match(markdown([{ ...demoB, files: 2 }], 'zh'), /保存文件数 \| 2/)
  for (const rows of [[], [demoA, demoB, demoA], [blank], [{ ...blank, status: 'cached' }]])
    assert.throws(() => markdown(rows, 'en'))
})

test('sample Markdown stays explicitly labelled and never produces an importable live link', () => {
  const demo = markdown([demoA], 'en', true)
  const pair = markdown([demoA, demoB], 'zh', true)
  assert.match(demo, /Sample data/)
  assert.match(pair, /示例数据/)
  assert.match(lastLink(demo), /\?lang=en#demo$/)
  assert.match(lastLink(pair), /\?lang=zh#compare$/)
  assert.doesNotMatch(demo + pair, /#v1=/)
})

test('the exact PNG is returned only for the current preview, including late privacy changes', async () => {
  let callback
  let current = true
  const canvas = {
    toBlob(done, type) {
      assert.equal(type, 'image/png')
      callback = done
    },
  }
  const blob = new Blob(['fixture'], { type: 'image/png' })
  const live = previewPNG(canvas, () => current)
  callback(blob)
  assert.strictEqual(await live, blob)
  const stale = previewPNG(canvas, () => current)
  current = false
  callback(blob)
  await assert.rejects(stale, /outdated/)
  const empty = previewPNG(canvas, () => true)
  callback(null)
  await assert.rejects(empty, /Unavailable/)
})
test('a stalled, superseded preview never calls the synchronous encoder', async () => {
  let renders = 0
  const data = {
    toBlob() {},
    toDataURL() {
      renders++
      return 'data:image/png;base64,AA=='
    },
  }
  const task = previewPNG(data, () => false)
  await assert.rejects(task, /outdated/)
  assert.equal(renders, 0)
})
