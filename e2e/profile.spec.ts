import { expect, test, type Page } from '@playwright/test'
import type { ComfyAPI } from '../src/collector.ts'

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/host(?:\?.*)?$/, (route) =>
    route.fulfill({ path: 'e2e/host.html', contentType: 'text/html; charset=utf-8' }),
  )
  await page.goto('/host?lang=en')
  await expect(page.locator('[data-renderslip]')).toBeVisible()
})

// Feed timestamped snapshots through the real extension listener. The fixture
// writes its matching history normally, with two additional server markers.
async function timedRun(page: Page, serverMs = 4700) {
  await page.evaluate((ms) => {
    const { api, run } = window.fixture
    if (!(api instanceof EventTarget)) throw Error('Missing event host')
    const host = api as unknown as ComfyAPI
    const fetch = host.fetchApi
    const id = 'private-timing'
    const start = 5000
    const saved = Object.getOwnPropertyDescriptor(performance, 'now')
    const base = Math.ceil(performance.now())
    let now = base
    try {
      Object.defineProperty(performance, 'now', { configurable: true, value: () => now })
      host.fetchApi = async (path, options) => {
        const res = await fetch.call(api, path, options)
        if (path !== '/history/' + id) return res
        const data = await res.json()
        data[id].prompt[3].create_time = start - 1100
        data[id].status.messages[1][1].timestamp = start + 200
        return Response.json(data)
      }
      const emit = (name: string, detail: unknown) =>
        api.dispatchEvent(new CustomEvent(name, { detail }))
      const state = (at: number, ...ids: string[]) => {
        now = base + at
        const nodes = Object.fromEntries(
          ids.map((node) => [node, { state: 'running', node_id: node, prompt_id: id }]),
        )
        emit('progress_state', { prompt_id: id, nodes })
      }
      emit('execution_start', { prompt_id: id, timestamp: start })
      state(200, '1')
      state(700, '4')
      now = base + 800
      emit('executing', '5')
      emit('progress_state', { prompt_id: 'foreign', nodes: { '9': { state: 'running' } } })
      state(3700, '4', '5')
      state(3900, '5')
      state(4400, '9')
      now = base + 4700
      run({ id, start, ms })
    } finally {
      host.fetchApi = fetch
      if (saved) Object.defineProperty(performance, 'now', saved)
      else Reflect.deleteProperty(performance, 'now')
    }
  }, serverMs)
}

test('server queue and browser intervals stay distinct across language and sidebar changes', async ({
  page,
}) => {
  await page.locator('aside').evaluate((el) => {
    el.style.width = '260px'
  })
  await timedRun(page)
  const profile = page.locator('.run-profile')
  const summary = profile.locator('summary')
  await expect(summary).toContainText('Sampling')
  await expect(summary).toContainText('64%')
  await summary.press('Enter')
  await expect(profile.locator('.profile-queue dd')).toHaveText('1.1s')
  await expect(profile.locator('.profile-server dd')).toHaveText(['200 ms', '4.5s', '1.1s'])
  await expect(profile.locator('.profile-observed h3')).toContainText('4.7s')
  const stages = profile.locator('.profile-list li')
  await expect(stages.first()).toContainText('Sampling')
  await expect(stages.first()).toContainText('3s')
  await profile.getByRole('button', { name: 'Time order' }).click()
  await expect(stages.first()).toContainText('Unassigned')
  await expect(stages.last()).toContainText('Output')
  await expect(stages).toHaveCount(6)
  await expect(profile.locator('.profile-list [data-phase="overlap"]')).toContainText('200 ms')
  await expect(profile).not.toContainText(/private|secret|77336778|\.mp4|\.safetensors|KSampler/i)
  await expect(page.locator('[data-renderslip]')).toBeVisible()
  expect(
    await page.locator('[data-renderslip]').evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1)
  await page.getByRole('button', { name: '切换到中文' }).click()
  await expect(summary).toContainText('耗时明细')
  await expect(profile.locator('.profile-stage').last()).toContainText('输出')
  expect(
    await page.locator('[data-renderslip]').evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1)
  await page.evaluate(() => window.reopen())
  await expect(summary).toContainText('采样')
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([
    '/system_stats',
    '/history/private-timing',
  ])
  expect(await page.evaluate(() => sessionStorage.getItem('renderslip.session.v1'))).not.toMatch(
    /private-timing|queuedMs|beforeCacheMs|intervals|profile/,
  )
  await page.reload()
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
  await expect(profile).toHaveCount(0)
})

test('a delayed browser trace cannot change a receipt or become an apparent cache hit', async ({
  page,
}) => {
  await timedRun(page, 50000)
  const profile = page.locator('.run-profile')
  await profile.locator('summary').click()
  await expect(profile.locator('.profile-server h3')).toContainText('50s')
  await expect(profile).toContainText('local estimate is hidden')
  await expect(profile.locator('.profile-observed')).toHaveCount(0)
  await page.evaluate(() => window.fixture.run({ id: 'cached-view', cached: ['4'] }))
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'cached')
  await expect(profile).toHaveCount(0)
  await page.locator('.runlist button').last().click()
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
  await expect(profile.locator('summary')).toBeVisible()
})
