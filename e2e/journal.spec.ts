import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { demoA } from '../src/format.ts'
import { readJournal, writeJournal } from '../src/journal.ts'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const saved = (page: Page) => page.evaluate(() => sessionStorage.getItem('renderslip.session.v1'))
const timings = (page: Page) => page.locator('.runlist .r-line strong')

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/host(?:\?.*)?$/, (route) =>
    route.fulfill({ path: 'e2e/host.html', contentType: 'text/html; charset=utf-8' }),
  )
  await page.goto('/host?lang=en')
  await expect(page.locator('[data-renderslip]')).toBeVisible()
})

// Feed events through the host, including on screens that do not render the list.
// Wait for the real collector to persist the receipts before the next assertion.
async function capture(page: Page, ...jobs: Record<string, unknown>[]) {
  const previous = JSON.parse((await saved(page)) ?? '{}').rows?.length ?? 0
  await page.evaluate((items) => {
    for (const options of items) window.fixture.run(options)
  }, jobs)
  await expect
    .poll(async () => JSON.parse((await saved(page)) ?? '{}').rows?.length)
    .toBe(previous + jobs.length)
}

async function download(page: Page, action: string, filename: string) {
  const pending = page.waitForEvent('download')
  await button(page, action).click()
  const file = await pending
  expect(file.suggestedFilename()).toBe(filename)
  return readFile(await file.path(), 'utf8')
}

test('history searches across languages and freezes a filtered export in capture order', async ({
  page,
}) => {
  await capture(
    page,
    { ms: 38000 },
    { ms: 5000, steps: 8 },
    { ms: 100, cached: ['4'] },
    { ms: 11000 },
    { ms: 26000 },
  )
  await button(page, 'History').click()
  const search = page.getByRole('searchbox', { name: 'Search runs' })
  const filter = page.getByLabel('Filter runs')
  const sort = page.getByLabel('Sort runs')
  await search.fill('no matches')
  await expect(button(page, 'Export')).toBeDisabled()
  await search.press('Escape')
  await expect(search).toHaveValue('')
  await filter.selectOption('cached')
  await expect(timings(page)).toHaveText(['Cache reused'])
  await filter.selectOption('sampled')
  await search.fill('Wan2.2 RTX4060 832×480 图生视频 20步')
  await expect(timings(page)).toHaveText(['26s', '11s', '38s'])
  await sort.selectOption('oldest')
  await expect(timings(page)).toHaveText(['38s', '11s', '26s'])
  await sort.selectOption('fastest')
  await expect(timings(page)).toHaveText(['11s', '26s', '38s'])

  await button(page, 'Export').click()
  await capture(page, { ms: 17000 })
  await page.getByLabel('Hide device and memory').check()
  const json = await download(page, 'Save session JSON', 'renderslip-session.json')
  const runs = readJournal(json)
  expect(runs?.map((r) => r.ms)).toEqual([26000, 11000, 38000])
  for (const row of runs!)
    expect(row).toMatchObject({ device: 'hidden', ram: 0, vram: 0, family: 'wan22', steps: 20 })
  const csv = await download(page, 'Save CSV · 3', 'renderslip-runs.csv')
  const [header, ...lines] = csv.trim().split('\r\n')
  expect(header).toContain('sampling_run_ms')
  expect(lines.map((line) => line.match(/^"\d+","sampled","video","(\d+)"/)?.[1])).toEqual([
    '38000',
    '11000',
    '26000',
  ])
  expect(json + csv).not.toMatch(/PRIVATE|secret-|77336778|example-\d+|4060|RTX|17000/i)
  await button(page, 'Back').click()
  await expect(timings(page)).toHaveText(['11s', '17s', '26s', '38s'])
  await button(page, 'Reset').click()
  await expect(timings(page)).toHaveText(['17s', '26s', '11s', 'Cache reused', '5s', '38s'])
})

test('a pinned A survives reload, compares in one click and stays stable through new runs', async ({
  page,
}) => {
  await capture(page, { ms: 40000 })
  await button(page, 'Pin as A').click()
  await expect(button(page, 'Unpin A')).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(button(page, 'Unpin A')).toBeVisible()
  await capture(page, { ms: 30000, steps: 12, cached: [] })
  await expect(page.locator('.baseline-line')).toContainText('40s')
  await button(page, 'Compare to A').click()
  await expect(page.locator('.delta')).toHaveText('B took 10s less')
  await expect(page.locator('.percent')).toHaveText('−25%')
  await expect(page.locator('.judgement')).toContainText('Sampling settings')
  await expect(page.locator('.judgement')).toContainText('Cache count')
  await capture(page, { ms: 15000 })
  await expect(page.locator('.bars strong')).toHaveText(['40s', '30s'])
  await button(page, 'Back').click()
  await button(page, 'Replace A').click()
  await button(page, 'Back to latest').click()
  await expect(page.locator('.baseline-line')).toContainText('30s')
  await button(page, 'Compare to A').click()
  await expect(page.locator('.percent')).toHaveText('−50%')
  await button(page, 'Back').click()
  await button(page, 'Unpin baseline').click()
  await page.reload()
  await expect(button(page, 'Compare')).toBeVisible()
  await expect(page.locator('.pin-tag')).toHaveCount(0)
})

test('repeats compare chronological endpoints, expose changed fields and export only the group', async ({
  page,
}) => {
  // The default fixture caches only upstream node 2. Node 4 is the sampler.
  await capture(page, { ms: 40000 }, { ms: 100, cached: ['4'] })
  await button(page, 'Repeats').click()
  await expect(page.getByRole('heading', { name: 'Match two runs' })).toBeVisible()
  await capture(
    page,
    { ms: 15000 },
    { ms: 9000, cached: [] },
    { ms: 400, event: 'execution_error' },
    { ms: 30000 },
  )
  await expect(page.locator('.sample-count')).toHaveText('1 repeat group, 1 single, 2 excluded')
  await expect(page.locator('.group-report')).toHaveCount(1)
  await expect(page.locator('.group-stats dd')).toHaveText(['30 s', '15 s', '40 s'])
  await expect(page.locator('.trend svg')).toHaveAttribute(
    'aria-label',
    'Execution times, oldest first · 40 s, 15 s, 30 s',
  )
  await button(page, 'First vs last').click()
  await expect(page.locator('.bars strong')).toHaveText(['40s', '30s'])
  await expect(page.locator('.judgement.match')).toContainText('Recorded settings match')
  const only = page.getByLabel('Changes only')
  await expect(only).toBeChecked()
  const fields = page.locator('.comp tbody th')
  await expect(fields).toHaveText(['Elapsed'])
  await only.uncheck()
  await expect(page.getByRole('rowheader', { name: 'Device' })).toBeVisible()
  await only.check()
  await expect(fields).toHaveText(['Elapsed'])
  await button(page, 'Swap').click()
  await expect(page.locator('.percent')).toHaveText('+33.3%')
  await button(page, 'Back').click()
  await button(page, 'Export group').click()
  const raw = await download(page, 'Save session JSON', 'renderslip-session.json')
  expect(readJournal(raw)?.map((r) => r.ms)).toEqual([30000, 15000, 40000])
})

test('new arrivals survive individual confirmation and invalidate stale clear-all confirmation', async ({
  page,
}) => {
  await capture(page, { ms: 41000 })
  await button(page, '切换到中文').click()
  await button(page, '设为基准 A').click()
  await button(page, '移除选中记录').click()
  await capture(page, { ms: 24000 })
  await expect(page.locator('.digits')).toHaveText('41.00s')
  await button(page, '确认移除').click()
  await expect(timings(page)).toHaveText(['24 秒'])
  await expect(page.locator('.pin-tag')).toHaveCount(0)
  await button(page, '设置').click()
  await button(page, '清空票根').click()
  await expect(button(page, '确认清空')).toBeVisible()
  await capture(page, { ms: 17000 })
  await expect(button(page, '确认清空')).toHaveCount(0)
  await expect(button(page, '清空票根')).toBeVisible()
  await button(page, '返回').click()
  await expect(timings(page)).toHaveText(['17 秒', '24 秒'])
  await page.reload()
  await expect(timings(page)).toHaveText(['17 秒', '24 秒'])
})

test('opened sessions have isolated selection, comparisons and a read-only run list', async ({
  page,
}) => {
  await capture(page, { ms: 7000 })
  await button(page, 'Pin as A').click()
  await button(page, 'History').click()
  const before = await saved(page)
  const paths = await page.evaluate(() => window.fixture.api.paths)
  const sample = { ...demoA, family: 'wan22' as const, cached: 1 }
  const file = writeJournal(
    [
      { ...sample, ms: 15000 },
      { ...sample, ms: 20000 },
    ],
    false,
  )
  await button(page, 'Open receipt or session').click()
  const select = (body: string) =>
    page.locator('.import input[type=file]').setInputFiles({
      name: 'session.json',
      mimeType: 'application/json',
      buffer: Buffer.from(body),
    })
  await select(JSON.stringify({ ...JSON.parse(file), prompt: 'not a session field' }))
  await expect(page.getByRole('alert')).toContainText('receipt link')
  await select(file)
  await expect(timings(page)).toHaveText(['15s', '20s'])
  await expect(button(page, 'Export')).toHaveCount(0)
  await button(page, 'Repeats').click()
  await expect(page.locator('.file-history .group-stats dd')).toHaveText(['17.5 s', '15 s', '20 s'])
  await expect(button(page, 'Export group')).toHaveCount(0)
  await button(page, 'Runs').click()
  await page.locator('.file-history .runlist button').last().click()
  await expect(button(page, 'Check output')).toHaveCount(0)
  await expect(button(page, 'Remove selected')).toHaveCount(0)
  await button(page, 'Use as A').click()
  await expect(page.locator('.session-view .baseline-line')).toContainText('20s')
  await page.locator('.file-history .runlist button').first().click()
  await button(page, 'Compare with A').click()
  await expect(page.locator('.delta')).toHaveText('B took 5s less')
  await button(page, 'All file records').click()
  await button(page, 'Close file').click()
  await expect(timings(page)).toHaveText(['7s'])
  await expect(page.locator('.pin-tag')).toHaveText('Baseline A')
  expect(await saved(page)).toBe(before)
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual(paths)
})
