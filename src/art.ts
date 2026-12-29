import { encode } from 'uqr'
import type { Slip, Lang } from './records.ts'
import { duration, gpuLabel, isFailed, isTimed, modelLabel, result } from './records.ts'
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
function label(c: Ctx, r: Slip, x: number, width: number, l: Lang, large: boolean) {
  const t = tr(l)
  const timed = isTimed(r)
  const metric = timed ? clockText(r.ms) : result(r, l)
  const d = r.ms >= 3600000 ? 'HH:MM:SS' : 'MM:SS'
  const info = timed
    ? metricLabel(r, l) + (r.ms >= 60000 ? '   /   ' + d : '')
    : r.ms && isFailed(r)
      ? t('Stopped after ', '停止于 ') + duration(r.ms, l)
      : metricLabel(r, l)
  text(c, info, x, 191, width, 30, fog, 500)
  text(c, metric, x - 4, 366, width, large ? 186 : 142, paper, 700, 'left', timed ? -6 : -2)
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
  text(
    c,
    'COMFYUI   /   ' + (b ? 'A + B' : '01') + '     •     ' + tag,
    1376,
    82,
    845,
    24,
    b || demo ? '#ffb28d' : fog,
    600,
    'right',
    1.6,
  )
  if (b) {
    for (const [i, r] of rows.entries()) {
      const x = 64 + i * 685
      text(c, i ? 'B' : 'A', x, 195, 50, 38, orange, 700)
      label(c, r, x + 60, 570, lang, false)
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
  if (b) {
    const diff = delta(rows, lang)
    text(c, diff || t('Run comparison', '两次执行对比'), 64, 504, 980, 45, ink, 700, 'left', -1)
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
      text(c, setting(r, lang) + '   ·   ' + originLabel(r, lang), 130, y + 42, 920, 27, muted, 500)
      if (!i) line(c, 65, y + 64, 1040, y + 64, '#deded7')
    }
    text(
      c,
      t(
        'Raw elapsed times. Settings and cache state may differ.',
        '原始用时对比。两次的设置和缓存状态可能不同。',
      ),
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
      originLabel(a, lang),
      a.confirmed ? t('User checked', '已核对') : a.files > 1 ? a.files + t(' files', ' 个文件') : '',
      a.cached ? a.cached + t(' cached nodes', ' 个节点命中缓存') : '',
    ].filter(Boolean)
    text(c, footer.join('    ·    '), 65, 769, 982, 26, muted, 500)
  }
  qr(c, url)
  text(c, t('Open receipt', '扫码看详情'), 1270, 765, 280, 25, ink, 600, 'center')
  for (const x of [0, w]) {
    c.fillStyle = '#f6f5ef'
    c.beginPath()
    c.arc(x, fold, 19, 0, Math.PI * 2)
    c.fill()
  }
  return url
}
