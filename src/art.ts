import { analyze } from './analysis.ts'
import { describeDuel, interval, seconds as seriesTime } from './duel.ts'
import type { Series } from './duel.ts'
import { encode } from 'uqr'
import type { Slip, Lang } from './records.ts'
import { redact, duration, gpuLabel, isFailed, isTimed, modelLabel, result } from './records.ts'
import {
  clockText,
  delta,
  inputLabel,
  linkFor,
  metricLabel,
  originLabel,
  setting,
  tr,
} from './format.ts'

// A stack of orange film edges. This is the brand illustration, not a performance graph.
export const contours = Array.from({ length: 38 }, (_, i) => {
  const t = i / 37
  const ease = Math.sin(t * Math.PI)
  return {
    d:
      'M -18 ' +
      (254 + 58 * t) +
      ' C ' +
      (160 + 135 * t) +
      ' ' +
      (268 + 54 * t) +
      ' ' +
      (96 + 180 * t) +
      ' ' +
      (-76 + 75 * t) +
      ' ' +
      (315 + 70 * t) +
      ' ' +
      (106 + 175 * t - 65 * ease) +
      ' S ' +
      (516 + 135 * t) +
      ' ' +
      (354 - 200 * t) +
      ' 757 ' +
      (2 + 124 * t),
    color:
      'rgb(' +
      Math.round(255 - 27 * t) +
      ',' +
      Math.round(180 - 114 * t) +
      ',' +
      Math.round(98 - 68 * t) +
      ')',
  }
})
export const contourSVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 350" fill="none" stroke-width="2">' +
  contours.map((p) => '<path stroke="' + p.color + '" d="' + p.d + '"/>').join('') +
  '</svg>'
const ink = '#10232e',
  paper = '#fcf9f1',
  muted = '#50626b',
  fog = '#b1c8cd',
  orange = '#ff733c'
type Ctx = CanvasRenderingContext2D
function text(
  c: Ctx,
  s: string,
  x: number,
  y: number,
  width: number,
  px: number,
  color: string,
  weight = 600,
  align: CanvasTextAlign = 'left',
  tracking = 0,
  mono = false,
) {
  c.save()
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'alphabetic'
  const set = (n: number) => {
    c.font =
      weight +
      ' ' +
      n +
      'px ' +
      (mono
        ? '"SFMono-Regular",Consolas,"Liberation Mono",monospace'
        : '"Inter","Arial","Helvetica Neue","Noto Sans CJK SC","Microsoft YaHei",sans-serif')
  }
  if ('letterSpacing' in c) c.letterSpacing = tracking + 'px'
  set(px)
  const actual = c.measureText(s).width
  if (actual > width) set(Math.max(14, Math.floor((px * width) / actual)))
  c.fillText(s, x, y, width)
  c.restore()
}
function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, color: string, dash = false) {
  c.save()
  c.strokeStyle = color
  c.lineWidth = 2
  if (dash) c.setLineDash([8, 10])
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.stroke()
  c.restore()
}
function logo(c: Ctx) {
  c.save()
  c.translate(58, 43)
  c.scale(1.45, 1.45)
  c.fillStyle = orange
  c.fill(
    new Path2D(
      'M3 9a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v7a4 4 0 0 0 0 8v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-7a4 4 0 0 0 0-8Z',
    ),
  )
  c.fillStyle = ink
  c.fill(new Path2D('M13 13.8q0-1.5 1.3-.7L23 19q1.4 1 0 2l-8.7 5.9q-1.3.8-1.3-.7Z'))
  c.setLineDash([2, 3])
  c.strokeStyle = '#753523'
  c.lineWidth = 1.4
  c.beginPath()
  c.moveTo(27, 4)
  c.lineTo(27, 36)
  c.stroke()
  c.restore()
  text(c, 'RenderSlip', 127, 88, 278, 46, paper, 700, 'left', -1.8)
}
function qr(c: Ctx, url: string) {
  const grid = encode(url, { ecc: 'M', border: 4 }).data
  const n = grid.length
  const cell = Math.floor(292 / n)
  const left = 1270 - Math.floor((n * cell) / 2),
    top = 596 - Math.floor((n * cell) / 2)
  c.fillStyle = '#fff'
  c.fillRect(left, top, cell * n, cell * n)
  c.fillStyle = ink
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (grid[y][x]) c.fillRect(left + x * cell, top + y * cell, cell, cell)
}
function label(c: Ctx, r: Slip, x: number, width: number, l: Lang, large: boolean, exact = false) {
  const t = tr(l)
  const timed = isTimed(r)
  const metric = timed ? (exact ? r.ms / 1000 + 's' : clockText(r.ms)) : result(r, l)
  const d = r.ms >= 3600000 ? 'HH:MM:SS' : 'MM:SS'
  const info = timed
    ? metricLabel(r, l) + (metric.includes(':') ? '   /   ' + d : '')
    : r.ms && isFailed(r)
      ? t('Stopped after ', '停止前用时 ') + duration(r.ms, l)
      : metricLabel(r, l)
  text(c, info, x, 191, width, 30, fog, 500)
  text(c, metric, x - 4, 366, width, large ? 186 : 142, paper, 700, 'left', timed ? -6 : -2)
}
// Resolve only while this preview is current. A privacy toggle can redraw the
// canvas while an earlier export still has the original pixels queued.
export function previewPNG(canvas: HTMLCanvasElement, current: () => boolean) {
  return new Promise<Blob>((resolve, reject) => {
    let done = false
    function finish(blob: Blob | null) {
      if (done) return
      done = true
      clearTimeout(slow)
      if (blob && current()) resolve(blob)
      else reject(Error('Unavailable or outdated preview'))
    }
    // Some browsers defer toBlob until an idle frame. For a stalled callback,
    // encode this fixed-size local canvas once, only while the preview is still current.
    const slow = setTimeout(() => {
      if (done) return
      if (!current()) return finish(null)
      try {
        const data = canvas.toDataURL('image/png')
        const prefix = 'data:image/png;base64,'
        if (!data.startsWith(prefix)) return finish(null)
        const bytes = atob(data.slice(prefix.length))
        const raw = new Uint8Array(bytes.length)
        for (let i = 0; i < bytes.length; i++) raw[i] = bytes.charCodeAt(i)
        finish(new Blob([raw], { type: 'image/png' }))
      } catch {
        finish(null)
      }
    }, 1000)
    try {
      canvas.toBlob(finish, 'image/png')
    } catch {
      finish(null)
    }
  })
}
export function paint(canvas: HTMLCanvasElement, rows: Slip[], lang: Lang, demo = false) {
  const t = tr(lang),
    [a, b] = rows
  const url = linkFor(rows, lang, demo)
  const w = 1440,
    h = 810,
    fold = 430
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')!
  c.fillStyle = paper
  c.fillRect(0, 0, w, h)
  const bg = c.createLinearGradient(0, 0, w, fold)
  bg.addColorStop(0, ink)
  bg.addColorStop(1, '#0b1921')
  c.fillStyle = bg
  c.fillRect(0, 0, w, fold)
  c.save()
  c.beginPath()
  c.rect(0, 0, w, fold)
  c.clip()
  c.translate(b ? 508 : 627, b ? 182 : 62)
  c.scale(b ? 1.58 : 1.24, b ? 0.89 : 1.25)
  c.globalAlpha = b ? 0.26 : 0.98
  for (const p of contours) {
    const edge = c.createLinearGradient(-15, 0, 160, 0)
    edge.addColorStop(0, p.color.replace('rgb(', 'rgba(').replace(')', ',0)'))
    edge.addColorStop(1, p.color)
    c.strokeStyle = edge
    c.lineWidth = 2.15
    c.stroke(new Path2D(p.d))
  }
  c.restore()
  logo(c)
  const tag = demo ? t('SAMPLE DATA', '演示数据') : t('SELF-REPORTED', '用户自报')
  text(c, 'COMFYUI     /     ' + tag, 1376, 82, 845, 24, demo ? '#ffb28d' : fog, 600, 'right', 1.6)
  if (b) {
    // Don't print two identical clocks next to a non-zero difference.
    const precise = isTimed(a) && isTimed(b) && a.ms !== b.ms && clockText(a.ms) === clockText(b.ms)
    for (const [i, r] of rows.entries()) {
      const x = 64 + i * 685
      text(c, i ? 'B' : 'A', x, 195, 50, 38, orange, 700)
      label(c, r, x + 60, 570, lang, false, precise)
    }
    line(c, 713, 159, 713, 369, '#3e525c')
  } else {
    label(c, a, 65, 700, lang, true)
  }
  line(c, 1102, fold + 8, 1102, h, '#bac4c1', true)
  const field = (k: string, v: string, y: number) => {
    text(c, k, 65, y, 171, 26, muted, 500)
    text(c, v, 262, y, 790, 38, ink, 650, 'left', -0.8)
  }
  const source = (r: Slip) => (isFailed(r) ? t('Event log', '事件记录') : originLabel(r, lang))
  if (b) {
    const diff = delta(rows, lang)
    text(c, diff || t('Settings comparison', '参数对比'), 64, 504, 980, 45, ink, 700, 'left', -1)
    for (const [i, r] of rows.entries()) {
      const y = 565 + 108 * i
      text(c, i ? 'B' : 'A', 65, y + 16, 58, 36, '#bc4318', 700)
      text(
        c,
        modelLabel(r, lang) + '   /   ' + gpuLabel(r, lang),
        130,
        y,
        920,
        32,
        ink,
        650,
        'left',
        -0.6,
      )
      const batch = r.files > 1 ? '   ·   ' + r.files + t(' files', ' 个文件') : ''
      text(c, setting(r, lang) + batch + '   ·   ' + source(r), 130, y + 42, 920, 27, muted, 500)
      if (!i) line(c, 65, y + 64, 1040, y + 64, '#deded7')
    }
    text(
      c,
      diff
        ? t(
            'Raw elapsed times. Settings and cache state may differ.',
            '原始用时对比。两次的设置和缓存状态可能不同。',
          )
        : t('No elapsed time comparison for these runs.', '这两条记录不计算用时差。'),
      65,
      774,
      970,
      23,
      muted,
      500,
    )
  } else {
    field(
      t('Model', '模型'),
      [modelLabel(a, lang), a.task !== 'other' ? inputLabel(a, lang) : '']
        .filter(Boolean)
        .join('   /   '),
      522,
    )
    field(t('Device', '设备'), gpuLabel(a, lang), 600)
    field(t('Settings', '参数'), setting(a, lang), 678)
    line(c, 65, 715, 1040, 715, '#d8dcd6')
    const footer = [
      result(a, lang),
      source(a),
      a.confirmed ? t('User checked', '已核对') : a.files > 1 ? a.files + t(' files', ' 个文件') : '',
      a.cached ? a.cached + t(' cached nodes', ' 个节点命中缓存') : '',
    ].filter(Boolean)
    text(c, footer.join('    ·    '), 65, 769, 982, 26, muted, 500)
  }
  qr(c, url)
  const scan = demo
    ? t('Open sample', '扫码看示例')
    : b
      ? t('Open comparison', '扫码看对比')
      : t('Open receipt', '扫码看详情')
  text(c, scan, 1270, 765, 280, 25, ink, 600, 'center')
  for (const x of [0, w]) {
    c.fillStyle = '#f6f5ef'
    c.beginPath()
    c.arc(x, fold, 19, 0, Math.PI * 2)
    c.fill()
  }
  return url
}

// The repeat card is a flat graphic. It contains no per-run links, QR payload or hidden metadata.
export function paintRepeats(
  canvas: HTMLCanvasElement,
  rows: Slip[],
  lang: Lang,
  hide: boolean,
  demo = false,
) {
  const t = tr(lang),
    w = 1440,
    h = 810,
    fold = 456
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const [group] = analyze(rows).groups
  if (!ctx || !group || group.count !== rows.length) return false
  const c = ctx
  const r = redact(rows[0], hide)
  const ordered = rows.map((row) => row.ms).reverse()
  const seconds = (n: number) => n / 1000 + t(' s', ' 秒')
  c.fillStyle = paper
  c.fillRect(0, 0, w, h)
  c.fillStyle = ink
  c.fillRect(0, 0, w, fold)
  logo(c)
  const tag = demo ? t('SAMPLE DATA', '示例数据') : t('SELF-REPORTED', '用户自报')
  text(c, 'COMFYUI     /     ' + tag, w - 62, 83, 670, 24, '#ffaf84', 700, 'right', 1.1)
  const label = t('Median time', '用时中位数') + '   /   ' + ordered.length + t(' runs', ' 次复测')
  text(c, label, 63, 184, 535, 31, fog, 540)
  text(c, seconds(group.medianMs), 58, 314, 530, 115, paper, 710, 'left', -3)
  const { fastestMs: lo, slowestMs: hi } = group
  const low = seconds(lo),
    high = seconds(hi)
  text(c, low + '   –   ' + high, 65, 393, 528, 33, fog, 540)
  // Draw a line over the measured range. Keep exact, unrounded axis limits visible.
  const x0 = 772,
    x1 = w - 82,
    y0 = 160,
    y1 = 351
  const x = (i: number) => x0 + (i * (x1 - x0)) / (ordered.length - 1)
  const y = (n: number) => (hi === lo ? (y0 + y1) / 2 : y1 - ((n - lo) * (y1 - y0)) / (hi - lo))
  const range = lo === hi ? [lo] : [lo, hi]
  for (const n of range) {
    text(c, seconds(n), x0 - 28, y(n) + 9, 126, 25, fog, 500, 'right')
    if (n !== group.medianMs) line(c, x0 - 6, y(n), x1 + 6, y(n), '#38505b')
  }
  line(c, x0 - 6, y(group.medianMs), x1 + 6, y(group.medianMs), '#b1c8cd', true)
  c.lineWidth = 5
  c.strokeStyle = orange
  c.lineJoin = 'round'
  c.beginPath()
  ordered.forEach((n, i) => (i ? c.lineTo(x(i), y(n)) : c.moveTo(x(i), y(n))))
  c.stroke()
  for (const [i, n] of ordered.entries()) {
    c.beginPath()
    c.arc(x(i), y(n), ordered.length > 18 ? 5 : 9, 0, Math.PI * 2)
    c.fillStyle = i === ordered.length - 1 ? orange : ink
    c.fill()
    c.lineWidth = ordered.length > 18 ? 3 : 4
    c.strokeStyle = i === ordered.length - 1 ? paper : orange
    c.stroke()
  }
  text(c, t('First', '最早'), x0 - 6, 410, 160, 24, fog, 550)
  text(c, t('Latest', '最新'), x1 + 6, 410, 160, 24, fog, 550, 'right')
  line(c, 986, 401, 1040, 401, '#b1c8cd', true)
  text(c, t('Median', '中位数'), 1053, 410, 142, 24, fog, 550)
  const fields = [
    [
      t('Model', '模型'),
      [modelLabel(r, lang), r.kind === 'video' ? inputLabel(r, lang) : t('Image', '图片')].join(
        '   /   ',
      ),
    ],
    [t('Device', '设备'), gpuLabel(r, lang)],
    [t('Settings', '参数'), setting(r, lang)],
  ]
  for (const [i, [key, val]] of fields.entries()) {
    text(c, key, 66, 538 + i * 70, 175, 28, muted, 520)
    text(c, val, 258, 540 + i * 70, 1115, 39, ink, 660, 'left', -0.65)
  }
  line(c, 65, 718, 1375, 718, '#d8dcd6')
  const source = [
    originLabel(r, lang),
    r.confirmed ? t('User checked', '已核对') : '',
    r.cached + t(r.cached === 1 ? ' cache hit' : ' cache hits', ' 个缓存节点'),
    t('Queue excluded', '不含排队'),
  ]
    .filter(Boolean)
    .join('    ·    ')
  text(c, source, 65, 770, 934, 26, muted, 510)
  text(c, t('Repeat runs', '同条件复测'), 1375, 770, 340, 28, '#a4380e', 650, 'right')
  for (const x of [0, w]) {
    c.fillStyle = '#f3f4ef'
    c.beginPath()
    c.arc(x, fold, 19, 0, Math.PI * 2)
    c.fill()
  }
  return true
}

// The comparison card draws the same selected groups as the two rails in the UI.
// Its only payload is pixels. No links, metadata or source identifiers are embedded.
export function paintComparison(
  canvas: HTMLCanvasElement,
  a: Series,
  b: Series,
  lang: Lang,
  hide: boolean,
  demo: boolean,
) {
  const w = 1440,
    h = 900,
    fold = 463
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')
  if (!c) return false
  const t = tr(lang)
  const { title, change, note, caution, fields } = describeDuel(a, b, lang, hide, demo)
  const teal = '#77ddd0',
    ember = '#ff9457'
  c.fillStyle = paper
  c.fillRect(0, 0, w, h)
  c.fillStyle = ink
  c.fillRect(0, 0, w, fold)
  logo(c)
  const tag = demo ? t('SAMPLE DATA', '示例数据') : t('SELF-REPORTED', '用户自报')
  text(c, 'COMFYUI     /     ' + tag, w - 64, 84, 640, 25, '#ffaf84', 700, 'right', 1)
  const low = Math.min(a.fastestMs, b.fastestMs)
  const high = Math.max(a.slowestMs, b.slowestMs)
  const x0 = 664,
    x1 = w - 85
  const x = (ms: number) =>
    high === low ? (x0 + x1) / 2 : x0 + ((x1 - x0) * (ms - low)) / (high - low)
  text(c, t('Median time', '用时中位数'), 66, 157, 480, 28, fog, 520)
  if (low === high) text(c, seriesTime(low, lang), x(low), 157, 330, 25, fog, 500, 'center')
  else {
    text(c, seriesTime(low, lang), x0 - 8, 157, 285, 25, fog, 500)
    text(c, seriesTime(high, lang), x1 + 8, 157, 285, 25, fog, 500, 'right')
    for (let i = 0; i < 5; i++) {
      const dx = x0 + ((x1 - x0) * i) / 4
      line(c, dx, 181, dx, 421, '#334650', i > 0 && i < 4)
    }
  }
  for (const [i, s] of [a, b].entries()) {
    const y = 227 + i * 143
    const color = i ? ember : teal
    const mark = i ? 'B' : 'A'
    text(c, mark, 65, y + 14, 60, 45, color, 710)
    text(c, seriesTime(s.medianMs, lang), 137, y + 16, 465, 75, paper, 715, 'left', -2)
    text(
      c,
      s.count + t(' runs', ' 次') + '    /    ' + interval(s, lang),
      140,
      y + 62,
      473,
      26,
      fog,
      500,
    )
    line(c, x0, y, x1, y, '#4b626d')
    line(c, x(s.fastestMs), y, x(s.slowestMs), y, color)
    const median = x(s.medianMs)
    c.fillStyle = color
    c.fillRect(median - 2, y - 39, 4, 78)
    c.beginPath()
    c.moveTo(median - 10, y - 47)
    c.lineTo(median + 10, y - 47)
    c.lineTo(median, y - 35)
    c.fill()
    // Stack close observations; their x position remains exact.
    const used: number[] = []
    const offsets = [0, -22, 22, -42, 42]
    for (const ms of s.times.slice().sort((left, right) => left - right)) {
      const dx = x(ms)
      let column = used.findIndex((last) => dx - last > 23)
      if (column < 0) column = used.length
      used[column] = dx
      c.save()
      c.translate(dx, y + offsets[column % offsets.length])
      c.beginPath()
      if (i) {
        c.rotate(Math.PI / 4)
        c.rect(-8, -8, 16, 16)
      } else c.arc(0, 0, 10, 0, Math.PI * 2)
      c.fillStyle = color
      c.fill()
      c.strokeStyle = ink
      c.lineWidth = 3
      c.stroke()
      c.restore()
    }
    const r = redact(s.sample, hide)
    const left = 65 + i * 692
    const model = [
      modelLabel(r, lang),
      r.kind === 'video' ? inputLabel(r, lang) : t('Image', '图片'),
    ].join('  /  ')
    text(c, mark, left, 535, 42, 32, i ? '#a4380e' : '#0e6b67', 700)
    text(c, model, left + 52, 535, 565, 36, ink, 690, 'left', -0.6)
    text(c, setting(r, lang), left, 595, 610, 31, ink, 590)
    const device = [gpuLabel(r, lang), r.ram ? t('RAM ', '内存 ') + r.ram + ' GB' : '']
      .filter(Boolean)
      .join(' · ')
    text(c, device, left, 646, 610, 28, muted, 520)
  }
  line(c, 720, 504, 720, 653, '#cfd8d6', true)
  line(c, 65, 688, w - 65, 688, '#cfd8d6')
  if (change) {
    text(c, title, 65, 760, 415, 32, muted, 580)
    text(c, change, w - 65, 764, 853, 57, ink, 710, 'right', -1)
  } else
    text(
      c,
      t('Different media · No relative change', '输出类型不同 · 不计算用时差'),
      65,
      757,
      1280,
      42,
      ink,
      680,
    )
  const differences = fields.filter((f) => f.changed).map((f) => f.label)
  const footer = differences.length
    ? t('Different settings', '差异项') + '  /  ' + differences.join(' · ')
    : note
  text(c, footer, 65, 817, 1300, 27, muted, 530)
  text(c, differences.length ? note + ' ' + caution : caution, 65, 861, 1300, 25, muted, 480)
  for (const edge of [0, w]) {
    c.fillStyle = '#edf2f4'
    c.beginPath()
    c.arc(edge, fold, 18, 0, Math.PI * 2)
    c.fill()
  }
  return true
}
