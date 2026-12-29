// Renders the very same standalone demo and sidebar that ship in a release.
// Requires local Chrome and FFmpeg with libwebp / libwebp_anim.
import { chromium } from '@playwright/test'
import { spawnSync } from 'node:child_process'
import { readFile, mkdir } from 'node:fs/promises'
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
    '2',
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
    await tab.goto(service.url + '/host?lang=' + lang)
    await tab.locator('aside').evaluate((el) => {
      el.style.width = '100%'
      el.style.background = '#1d2024'
    })
    await tab.locator('.empty button').first().click()
    for (const mode of ['runs', 'compare', 'share']) {
      if (mode === 'compare') await tab.locator('.home-actions button').nth(1).click()
      if (mode === 'share') await tab.locator('.actions .primary').click()
      await tab.mouse.move(0, 0)
      await tab.waitForTimeout(180)
      const image = await tab.screenshot({ clip: { x: 0, y: 0, width: 340, height: 630 } })
      panels.push('data:image/png;base64,' + image.toString('base64'))
    }
    for (const pair of [false, true]) {
      await tab.goto(service.url + '/?lang=' + lang + (pair ? '#compare' : '#demo'))
      await tab.locator('canvas').waitFor()
      await tab.waitForTimeout(100)
      images.push(await tab.locator('canvas').evaluate((el) => el.toDataURL()))
    }
    for (const [shape, w, h] of [
      ['wide', 1280, 574],
      ['narrow', 600, 770],
    ]) {
      await paint.setViewportSize({ width: w, height: h })
      for (const theme of ['light', 'dark']) {
        const path = 'hero-' + lang + '-' + shape + '-' + theme
        for (let i = 0; i < 2; i++) {
          const title = zh ? '每次运行，留一张票根。' : 'A receipt for every run.'
          const description = zh
            ? '照常运行工作流，自动记录用时。<br>分享参数和结果，提示词留在本地。'
            : 'Capture timings, compare two runs and share the numbers without your prompt.'
          const caption = zh ? ['单次记录', '两次对比'][i] : ['ONE RUN', 'A + B'][i]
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
            '</span><i class="' +
            (i ? '' : 'active') +
            '"></i><i class="' +
            (i ? 'active' : '') +
            '"></i></div>' +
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
      ? ['查看记录', '核对差异', '分享票根']
      : ['Review the run', 'Compare changes', 'Share the card']
    await paint.setViewportSize({ width: 1200, height: 751 })
    const screens = panels.map(
      (src, i) =>
        '<div><header><b>0' +
        (i + 1) +
        '</b> ' +
        captions[i] +
        '</header><section><img src="' +
        src +
        '"/></section></div>',
    )
    await paint.setContent(
      '<!doctype html><html lang="' +
        lang +
        '"><style>section{position:relative;width:340px;border-radius:15px;overflow:hidden;margin:auto;box-shadow:0 10px 18px #0b22351c}section:after{content:"";position:absolute;inset:auto 0 0;height:43px;background:linear-gradient(transparent,#1d2024 95%)}img{display:block}body{margin:0;background:#e9eee9;color:#172935;display:flex;justify-content:space-evenly}header{font:650 25px "Segoe UI",Arial,sans-serif;height:80px;display:flex;align-items:center;gap:13px;letter-spacing:-.03em}b{font:600 20px Consolas,monospace;color:#a23a16}img{width:340px;border-radius:15px;box-shadow:0 12px 21px #142c3418}</style><body>' +
        screens.join('') +
        '</body></html>',
    )
    await paint.screenshot({ path: tmp + 'sidebar-' + lang + '.png' })
    still(tmp + 'sidebar-' + lang + '.png', out + 'sidebar-' + lang + '.webp')
    await paint.setViewportSize({ width: 388, height: 736 })
    await paint.setContent(
      '<!doctype html><html lang="' +
        lang +
        '"><style>section{position:relative;width:340px;border-radius:15px;overflow:hidden;margin:auto;box-shadow:0 10px 18px #0b22351c}section:after{content:"";position:absolute;inset:auto 0 0;height:43px;background:linear-gradient(transparent,#1d2024 95%)}img{display:block}body{margin:0;background:#e9eee9;color:#172935;text-align:center}header{font:650 22px "Segoe UI",Arial,sans-serif;height:80px;display:flex;justify-content:center;align-items:center;gap:13px}b{font:600 20px Consolas,monospace;color:#a23a16}img{width:340px;border-radius:15px;box-shadow:0 8px 22px #122d381a}</style><body>' +
        screens[0] +
        '</body></html>',
    )
    await paint.screenshot({ path: tmp + 'sidebar-narrow-' + lang + '.png' })
    still(tmp + 'sidebar-narrow-' + lang + '.png', out + 'sidebar-narrow-' + lang + '.webp')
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
