import { test, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { demoA } from '../src/format.ts'
import { writeJournal } from '../src/journal.ts'

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (r) =>
    r.fulfill({
      path: new URL(r.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
})

test('demo plan marks sample data, validates inputs and keeps rates separate by currency', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          document.documentElement.dataset.plan = text
        },
      },
    }),
  )
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await page.goto('/?lang=zh#repeats')
  const planner = page.locator('.batch-plan').first()
  const jobs = planner.getByLabel('任务数')
  const price = planner.getByLabel('每小时单价（可选）')
  const currency = planner.getByLabel('币种')
  const copy = planner.getByRole('button', { name: '复制计划' })
  await expect(planner.locator('summary')).toContainText('批量计划')
  await expect(jobs).toBeHidden()
  const before = requests.length
  await planner.locator('summary').press('Enter')
  await expect(jobs).toHaveValue('10')
  await expect(price).toHaveValue('')
  await expect(currency).toHaveValue('CNY')
  await jobs.fill('1.5')
  await expect(jobs).toHaveAttribute('aria-invalid', 'true')
  await expect(copy).toHaveCount(0)
  await jobs.fill('2')
  await price.fill('10.8')
  await expect(planner.locator('.batch-quote')).toContainText('CNY')
  await currency.selectOption('USD')
  await expect(price).toHaveValue('')
  await expect(planner.locator('.batch-quote')).toHaveCount(0)
  await price.fill('-4')
  await expect(copy).toBeDisabled()
  await currency.selectOption('CNY')
  await expect(price).toHaveValue('10.8')
  await copy.click()
  await expect(planner.locator('.announce')).toHaveText('已复制计划')
  const text = await page.evaluate(() => document.documentElement.dataset.plan)
  expect(text).toContain('示例数据')
  expect(text).toContain('10.8 CNY/小时')
  expect(text).not.toMatch(/RTX|4060|https?:|PRIVATE|USD/)
  await price.fill('3')
  await expect(planner.locator('.announce')).toBeEmpty()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  const audit = await new AxeBuilder({ page })
    .include('.batch-plan')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(audit.violations.map((v) => v.id)).toEqual([])
  expect(requests.slice(before)).toEqual([])
  expect(await page.evaluate(() => sessionStorage.length + localStorage.length)).toBe(0)
})

test('sidebar time budget counts only whole runs and falls back to plain text without clipboard', async ({
  page,
}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.setViewportSize({ width: 260, height: 850 })
  await page.goto('/host?lang=en')
  await page.getByRole('button', { name: 'Open receipt or session' }).click()
  const sample = writeJournal(
    [25_000, 35_000].map((ms) => ({ ...demoA, ms })),
    false,
  )
  await page.locator('.import input[type=file]').setInputFiles({
    name: 'PRIVATE_session.json',
    mimeType: 'application/json',
    buffer: Buffer.from(sample),
  })
  await page.getByRole('button', { name: 'Repeats', exact: true }).click()
  const panel = page.locator('.file-history .batch-plan')
  await panel.locator('summary').click()
  await expect(panel.locator('.batch-estimate')).toHaveText('5m')
  await panel.getByRole('button', { name: 'Time limit' }).click()
  const minutes = panel.getByLabel('Minutes available')
  await minutes.fill('1.1')
  await panel.getByLabel('Hourly rate (optional)').fill('60')
  await expect(panel.locator('.batch-estimate')).toHaveText('2 runs')
  await expect(panel.locator('.batch-used')).toContainText('Left 6 s')
  await expect(panel.locator('.batch-quote dd')).toHaveText('USD 1.00')
  await panel.getByRole('button', { name: 'Copy plan' }).click()
  const fallback = panel.getByRole('textbox', { name: 'Batch plan', exact: true })
  await expect(fallback).toHaveValue(/2 runs[\s\S]+USD 1.00/)
  expect(await fallback.inputValue()).not.toMatch(/Sample data|PRIVATE|RTX|4060|https?:/)
  expect(
    await page.locator('[data-renderslip]').evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1)
  await minutes.fill('0.1')
  await expect(panel.locator('.batch-estimate')).toHaveText('0 runs')
  await expect(panel.locator('.batch-quote dd')).toHaveText('USD 0.00')
  await expect(fallback).toHaveCount(0)
  await panel.getByRole('button', { name: 'Run count' }).click()
  await expect(panel.getByLabel('Runs to plan')).toHaveValue('10')
})
