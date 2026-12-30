// Renders the very same standalone demo and sidebar that ship in a release.
// Requires local Chrome and FFmpeg with libwebp / libwebp_anim.
import { chromium } from '@playwright/test'
import { spawnSync } from 'node:child_process'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { serve } from './serve.mjs'
import { contourSVG } from '../src/art.ts'
const service = await serve()
const browser = await chromium.launch({
  headless: true,
  channel: process.env.BROWSER_CHANNEL || 'chrome',
})
const css = await readFile('scripts/gallery.css', 'utf8')
const mark = 'data:image/svg+xml;base64,' + (await readFile('site/icon.svg')).toString('base64')
const out = 'docs/media/'
const tmp = '.temp/gallery/'
await mkdir(out, { recursive: true })
await mkdir(tmp, { recursive: true })
const arrow =
  '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 19 19 5M6 5h13v13"/></svg>'

function convert(args) {
  const task = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { windowsHide: true })
  if (task.error) throw task.error
  if (task.status) throw Error(task.stderr.toString())
}
const still = (path, out) =>
  convert([
    '-i',
    path,
    '-frames:v',
    '1',
    '-c:v',
    'libwebp',
    '-quality',
    '94',
    '-compression_level',
    '6',
    out,
  ])
const animate = (pattern, out) =>
  convert([
    '-framerate',
    '1/4',
    '-i',
    pattern,
    '-frames:v',
    '3',
    '-c:v',
    'libwebp_anim',
    '-quality',
    '93',
    '-compression_level',
    '6',
    '-loop',
    '0',
    out,
  ])
async function gallery(lang) {
  const zh = lang === 'zh'
  const tab = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 340, height: 920 } })
  const paint = await browser.newPage({ deviceScaleFactor: 1.3 })
  const images = []
  const panels = []
  try {
    await tab.route(/^http:\/\/127\.0\.0\.1:\d+\/(?:host)?(?:\?.*)?$/, (r) =>
      r.fulfill({
        path: new URL(r.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
        contentType: 'text/html; charset=utf-8',
      }),
    )
    await tab.goto(service.url + '/host?lang=' + lang)
    await tab.locator('aside').evaluate((el) => {
      el.style.width = '100%'
      el.style.background = '#1b2024'
    })
    const screen = async () => {
      await tab.mouse.move(0, 0)
      await tab.waitForTimeout(180)
      const image = await tab.screenshot({ clip: { x: 0, y: 0, width: 340, height: 662 } })
      panels.push('data:image/png;base64,' + image.toString('base64'))
    }
    // Only synthetic runs are used for the screenshots. No real queue or stored history.
    await tab.evaluate(() => {
      for (const ms of [268400, 273110, 251200, 264500, 261920]) window.fixture.run({ ms })
    })
    await tab.waitForSelector('.ticket[data-status="sampled"]')
    await screen()
    const tabs = tab.locator('.section-switch button')
    await tabs.nth(2).click()
    await tab.waitForSelector('.group-report')
    await screen()
    await tabs.first().click()
    await tab.locator('.history-tools .mini').first().click()
    await tab.locator('.home-actions button').nth(1).click()
    await tab.waitForSelector('.comp')
    await tab.locator('.compare-controls input').uncheck()
    await screen()
    for (const hash of ['#demo', '#compare', '#repeats']) {
      await tab.goto(service.url + '/?lang=' + lang + hash)
      const canvas = tab.locator(hash === '#repeats' ? '.guide .print' : '.card-preview .print')
      await canvas.waitFor()
      await tab.waitForTimeout(100)
      const data = await canvas.evaluate((el) => el.toDataURL())
      images.push(data)
      if (hash === '#repeats')
        await writeFile(tmp + 'repeat-' + lang + '.png', Buffer.from(data.split(',')[1], 'base64'))
    }
    for (const [shape, w, h] of [
      ['wide', 1280, 574],
      ['narrow', 600, 770],
    ]) {
      await paint.setViewportSize({ width: w, height: h })
      for (const theme of ['light', 'dark']) {
        const path = 'hero-' + lang + '-' + shape + '-' + theme
        for (let i = 0; i < images.length; i++) {
          const title = zh ? '这次快了多少？' : 'Did that change save time?'
          const description = zh
            ? '自动记录用时，对比每次改动。<br>复测看中位数，分享不带提示词。'
            : 'Time ComfyUI runs, spot cache hits and share the median without your prompt.'
          const caption = zh
            ? ['单次记录', '两次对比', '复测趋势'][i]
            : ['ONE RUN', 'A / B', 'REPEATS'][i]
          const html =
            '<!doctype html><html lang="' +
            lang +
            '"><style>' +
            css +
            '</style><body class="' +
            theme +
            '">' +
            '<div class="grid"></div><div class="tape">' +
            contourSVG +
            '</div>' +
            '<div class="info"><div class="eyebrow"><img src="' +
            mark +
            '"/>COMFYUI &nbsp;/&nbsp; SIDEBAR</div>' +
            '<h1>RenderSlip</h1><h2>' +
            title +
            '</h2><p>' +
            description +
            '</p><div class="cta">' +
            (zh ? '试用交互演示' : 'Try the live demo') +
            arrow +
            '</div></div>' +
            '<img class="card" src="' +
            images[i] +
            '"/><div class="index"><span>' +
            caption +
            '</span>' +
            images.map((_, j) => '<i class="' + (i === j ? 'active' : '') + '"></i>').join('') +
            '</div>' +
            '</body></html>'
          await paint.setContent(html)
          await paint.screenshot({ path: tmp + path + '-' + i + '.png' })
        }
        if (theme === 'light')
          still(tmp + path + '-0.png', out + 'hero-' + lang + '-' + shape + '-still.webp')
        animate(tmp + path + '-%d.png', out + path + '.webp')
      }
    }
    const captions = zh
      ? ['核对票根', '查看复测', '比较改动']
      : ['Check the run', 'Inspect repeats', 'Review changes']
    const screens = panels.map(
      (src, i) =>
        '<div class="shot"><header><b>0' +
        (i + 1) +
        '</b>' +
        captions[i] +
        '</header><section><img src="' +
        src +
        '"/></section></div>',
    )
    for (const narrow of [false, true]) {
      const path = 'sidebar-' + (narrow ? 'narrow-' : '') + lang
      await paint.setViewportSize({ width: narrow ? 392 : 1200, height: 820 })
      await paint.setContent(
        '<!doctype html><html lang="' +
          lang +
          '"><style>' +
          css +
          '</style><body class="gallery"><main>' +
          (narrow ? screens[1] : screens.join('')) +
          '</main><footer><span>RenderSlip &nbsp; / &nbsp; ComfyUI</span><span>' +
          (zh ? '界面示例 · 模拟数据' : 'Interface preview · Sample data') +
          '</span></footer></body></html>',
      )
      await paint.screenshot({ path: tmp + path + '.png' })
      still(tmp + path + '.png', out + path + '.webp')
    }
    console.log('Rendered', lang)
  } finally {
    await tab.close()
    await paint.close()
  }
}
try {
  await gallery('en')
  await gallery('zh')
} finally {
  await browser.close()
  service.close()
}
