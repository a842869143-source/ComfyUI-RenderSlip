import { expect, test, type Page } from '@playwright/test'
import { unpack } from '../src/records.ts'

const emit = (page: Page, name: string, detail: string | Record<string, unknown>) =>
  page.evaluate(
    ({ name, detail }) => {
      const { api } = window.fixture
      if (!(api instanceof EventTarget)) throw Error('Missing ComfyUI event target')
      api.dispatchEvent(new CustomEvent(name, { detail }))
    },
    { name, detail },
  )

const id = 'private-live-job'
const start = 1_000
const ms = 93_275
const head = { prompt_id: id, timestamp: start }
const step = { prompt_id: id, node: '12:7', value: 3, max: 20 }
const end = { prompt_id: id, timestamp: start + ms }

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/host(?:\?.*)?$/, (route) =>
    route.fulfill({ path: 'e2e/host.html', contentType: 'text/html; charset=utf-8' }),
  )
  await page.goto('/host?lang=en')
  await expect(page.getByText('Ready to record')).toBeVisible()
})

test('only the current node advances the live bar and receipt timing comes from ComfyUI', async ({
  page,
}) => {
  const status = page.locator('.capture-bar').getByRole('status')
  const timer = page.getByLabel('Local timer')
  const bar = page.getByRole('progressbar', { name: 'Current node progress' })

  await emit(page, 'execution_start', head)
  await expect(status).toHaveText('Running')
  await expect(timer).toHaveText(/^\d{2}:\d{2}$/)
  await expect(bar).toHaveCount(0)
  await emit(page, 'progress', step)
  await expect(bar).toBeVisible()
  await expect(bar).toHaveJSProperty('value', 3)
  await expect(bar).toHaveJSProperty('max', 20)
  await expect(page.getByText('3 / 20', { exact: true })).toBeVisible()

  await emit(page, 'progress', { ...step, prompt_id: 'another-job', value: 17 })
  // Wait for a real timer tick before checking that the unrelated event was ignored.
  const previous = await timer.innerText()
  await expect(timer).not.toHaveText(previous)
  await expect(bar).toHaveJSProperty('value', 3)

  // The frontend sends the display node id directly, without wrapping it in a prompt.
  await emit(page, 'executing', '5')
  await expect(bar).toHaveCount(0)
  await expect(timer).toBeVisible()
  await emit(page, 'progress', { ...step, node: '5', value: 1, max: 4 })
  await expect(bar).toHaveJSProperty('value', 1)
  await expect(bar).toHaveJSProperty('max', 4)
  await page.evaluate(() => window.reopen())
  await expect(bar).toHaveJSProperty('value', 1)
  await expect(bar).toHaveJSProperty('max', 4)
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([])

  // A terminal event can precede the history write. The fixture then publishes the
  // matching history and replays the same events, which must not add a second row.
  await emit(page, 'execution_success', end)
  await expect(status).toHaveText('Checking output')
  await expect(timer).toBeVisible()
  await expect(bar).toHaveCount(0)
  await page.evaluate((options) => window.fixture.run(options), { id, start, ms })
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
  await expect(page.locator('.ticket .digits')).toHaveText('01:33')
  await expect(page.locator('.runlist li')).toHaveCount(1)
  await expect(timer).toHaveCount(0)
  const raw = await page.evaluate(() => sessionStorage.getItem('renderslip.session.v1')!)
  expect(raw).not.toContain(id)
  expect(unpack(JSON.parse(raw).rows[0])?.ms).toBe(ms)
})

test('pause discards live progress and late events stay ignored after remount and resume', async ({
  page,
}) => {
  const bar = page.getByRole('progressbar', { name: 'Current node progress' })
  const timer = page.getByLabel('Local timer')
  await emit(page, 'execution_start', head)
  await emit(page, 'progress', step)
  await expect(bar).toBeVisible()
  await page.getByRole('button', { name: 'Pause capture', exact: true }).click()
  await expect(timer).toHaveCount(0)
  await expect(bar).toHaveCount(0)
  await page.evaluate(() => window.reopen())
  await expect(page.getByText('Capture paused')).toBeVisible()
  await page.evaluate(() => window.fixture.run({ id: 'while-paused' }))
  await page.getByRole('button', { name: 'Resume capture', exact: true }).click()
  await emit(page, 'progress', { ...step, value: 19 })
  await emit(page, 'execution_success', end)
  await expect(page.getByText('Ready to record')).toBeVisible()
  await expect(timer).toHaveCount(0)
  await expect(bar).toHaveCount(0)
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([])

  // A fast run may begin in the same browser task as the panel is mounted.
  await page.evaluate(() => {
    window.reopen()
    window.fixture.run({ id: 'fresh-job' })
  })
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
  await expect(page.locator('.runlist li')).toHaveCount(1)
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([
    '/system_stats',
    '/history/fresh-job',
  ])
})
