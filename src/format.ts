import {
  blank,
  canShare,
  clean,
  decodeURL,
  duration,
  gpuLabel,
  isSample,
  isTimed,
  mediaLabel,
  modelLabel,
  result,
  shareURL,
  site,
  size,
} from './records.ts'
import type { Lang, Slip } from './records.ts'

export type Text = (en: string, zh: string) => string
export const tr =
  (lang: Lang): Text =>
  (en, zh) =>
    lang === 'zh' ? zh : en
export const taskLabels = {
  t2v: ['Text to video', '文生视频'],
  i2v: ['Image to video', '图生视频'],
  flf: ['First and last frames', '首尾帧'],
  ref: ['Reference to video', '参考生视频'],
  other: ['Unspecified', '未注明'],
}
export const inputLabel = (r: Slip, l: Lang) => taskLabels[r.task][l === 'zh' ? 1 : 0]
export const originLabel = (r: Slip, l: Lang) => {
  const t = tr(l)
  return r.origin === 'file'
    ? t('File metadata', '文件信息')
    : r.origin === 'edited'
      ? t('User edited', '手动修订')
      : t('Workflow estimate', '工作流推断')
}
export const setting = (r: Slip, l: Lang) =>
  [
    size(r),
    r.kind === 'video' ? mediaLabel(r, l) : '',
    r.steps ? r.steps + tr(l)(' steps', ' 步') : '',
  ]
    .filter((x) => x && x !== '—')
    .join(' · ') || mediaLabel(r, l)
export const shortOutput = (r: Slip, l: Lang) =>
  r.files > 1
    ? r.files + tr(l)(' files', ' 个文件')
    : r.kind === 'image'
      ? tr(l)('Image', '图片')
      : mediaLabel(r, l)
export const scale = (v: number) =>
  v < 0.01 ? '<0.01' : Number(v.toFixed(v < 10 ? 2 : 1)).toLocaleString('en-US')
export const timing = (r: Slip, l: Lang) => (r.ms && isTimed(r) ? duration(r.ms, l) : result(r, l))
export const clockText = (ms: number) => {
  if (!ms) return '—'
  if (ms < 60000) return (ms / 1000).toFixed(ms < 100 || ms > 59994 ? 3 : 2) + 's'
  const seconds = Math.floor(ms / 1000),
    h = Math.floor(seconds / 3600)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    (h ? h + ':' : '') +
    (h ? pad(Math.floor(seconds / 60) % 60) : pad(Math.floor(seconds / 60))) +
    ':' +
    pad(seconds % 60)
  )
}
export const classification = (r: Slip, l: Lang) => {
  const t = tr(l)
  if (r.status === 'cached')
    return t(
      'The output or every recognized sampler was cached. Excluded from timing and sharing.',
      '输出节点或所有已识别的采样器复用了缓存。这条记录不计时，也不参与分享。',
    )
  if (r.status === 'review')
    return t(
      'No clear saved output, incomplete history, or mixed cache. Try a fresh run with one Save node.',
      '未能确认单一保存结果、历史不完整或部分采样命中缓存。请用一个保存节点重新运行。',
    )
  if (r.status === 'cancelled')
    return t(
      'The run was interrupted. Time until interruption is separate from generation time.',
      '任务被中断。中断前用时不计入成功生成。',
    )
  if (r.status === 'oom')
    return t(
      'Memory ran out. The event does not distinguish system memory from VRAM.',
      '内存不足。仅凭报错类型无法确定是内存还是显存。',
    )
  if (r.status === 'failed')
    return t(
      'The job failed. Error text was discarded for privacy.',
      '执行失败。为保护隐私，未保留错误原文。',
    )
  if (r.status === 'exported')
    return t(
      'No known sampler on this branch. Time covers processing and export only.',
      '在输出分支未识别到采样器。仅记录处理与导出耗时。',
    )
  if (r.files > 1)
    return t('Batch timing covers all saved outputs.', '这次计时包含批量保存的全部结果。')
  if (r.confirmed) return t('Output checked by the person who ran it.', '运行者已核对输出。')
  return t(
    'Check the actual output before submitting a video result.',
    '填写视频实测前，请核对实际输出。',
  )
}
export const demoA: Slip = clean({
  ...blank,
  status: 'sampled',
  kind: 'video',
  device: '4060l',
  vram: 8,
  ram: 32,
  family: 'wan',
  task: 'i2v',
  ms: 268400,
  width: 832,
  height: 480,
  frames: 81,
  fps: 16,
  duration: 5.063,
  steps: 20,
  cached: 3,
  samplers: 1,
  files: 1,
})
export const demoB: Slip = clean({ ...demoA, steps: 12, ms: 181350, cached: 4 })
export const demoRows = (pair: boolean) => (pair ? [demoA, demoB] : [demoA])
export const linkFor = (rows: Slip[], lang: Lang, demo: boolean) =>
  demo ? site + '?lang=' + lang + (rows.length === 2 ? '#compare' : '#demo') : shareURL(rows, lang)

export function delta(rows: Slip[], l: Lang) {
  const [a, b] = rows
  const t = tr(l)
  if (
    !a ||
    !b ||
    !isTimed(a) ||
    !isTimed(b) ||
    a.kind !== b.kind ||
    a.status !== b.status ||
    a.files !== b.files
  )
    return ''
  const diff = b.ms - a.ms
  if (!diff) return t('Equal elapsed time', '两次用时相同')
  return (
    t('B took ', 'B ') +
    (diff < 0 ? t('', '少用 ') : t('', '多用 ')) +
    duration(Math.abs(diff), l) +
    t(diff < 0 ? ' less' : ' more', '')
  )
}
export function clipboardText(rows: Slip[], l: Lang, demo: boolean) {
  const t = tr(l)
  return [
    demo
      ? t('RenderSlip · Example', 'RenderSlip · 示例')
      : t('RenderSlip · ComfyUI runs', 'RenderSlip · ComfyUI 实测'),
    ...rows.map((r, i) =>
      [
        rows.length === 2 ? (i ? 'B' : 'A') : '',
        modelLabel(r, l),
        gpuLabel(r, l),
        setting(r, l),
        result(r, l),
        isTimed(r) ? duration(r.ms, l) : '',
        originLabel(r, l),
      ]
        .filter(Boolean)
        .join(' / '),
    ),
    delta(rows, l),
    linkFor(rows, l, demo),
  ]
    .filter(Boolean)
    .join('\n')
}
export function readReceipt(raw: string): Slip[] | null {
  if (raw.length > 16384) return null
  try {
    const doc = JSON.parse(raw)
    if (
      doc?.schema !== 'renderslip-capture/v1' ||
      !Array.isArray(doc.runs) ||
      !doc.runs.length ||
      doc.runs.length > 2
    )
      return null
    const rows: Slip[] = doc.runs.map(clean)
    return rows.every(canShare) ? rows : null
  } catch {
    return null
  }
}
// Parse locally. Never fetch the pasted address, or send it to ComfyUI.
export function readShared(value: string): Slip[] | null {
  const raw = value.trim()
  if (raw.length > 16384) return null
  if (raw.startsWith('{')) return readReceipt(raw)
  if (raw.startsWith('#v1=')) return decodeURL(raw)
  if (!raw.startsWith(site)) return null
  try {
    const url = new URL(raw)
    const canonical = new URL(site)
    if (url.origin !== canonical.origin || url.pathname !== canonical.pathname) return null
    return decodeURL(url.hash)
  } catch {
    return null
  }
}
export function metricLabel(r: Slip, l: Lang) {
  const t = tr(l)
  if (isSample(r)) return t('Execution time', '执行用时')
  if (r.status === 'exported') return t('Processing time', '处理用时')
  return t('Run status', '执行状态')
}
