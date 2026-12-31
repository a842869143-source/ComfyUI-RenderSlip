import { clean, isFailed, isSample } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { tr } from './format.ts'

export const lanes = ['sampled', 'exported', 'cached', 'stopped', 'review'] as const
export type Lane = (typeof lanes)[number]

export function lane(row: Slip): Lane {
  if (isSample(row)) return 'sampled'
  if (row.status === 'exported') return 'exported'
  if (row.status === 'cached') return 'cached'
  return isFailed(row) ? 'stopped' : 'review'
}

export function laneTitle(kind: Lane, lang: Lang) {
  const t = tr(lang)
  const names: Record<Lane, string> = {
    sampled: t('Sampled', '含采样'),
    exported: t('Processed', '仅处理'),
    cached: t('Cached', '复用缓存'),
    stopped: t('Stopped', '异常或中断'),
    review: t('Unclear', '待核对'),
  }
  return names[kind]
}

// Only add execution time where the corresponding phase has evidence.
// A sum of durations is not wall-clock throughput when jobs overlap.
export function summarize(rows: readonly Slip[]) {
  const counts = { sampled: 0, exported: 0, cached: 0, stopped: 0, review: 0 }
  let sampleMs = 0,
    exportMs = 0,
    stoppedMs = 0,
    checked = 0,
    peak = 0
  for (const raw of rows) {
    const r = clean(raw),
      kind = lane(r)
    counts[kind]++
    if (kind === 'sampled') {
      sampleMs += r.ms
      if (r.confirmed) checked++
      peak = Math.max(peak, r.ms)
    } else if (kind === 'exported') exportMs += r.ms
    else if (kind === 'stopped') stoppedMs += r.ms
  }
  return { counts, checked, sampleMs, exportMs, stoppedMs, peak }
}
export const seconds = (ms: number, l: Lang) => Number((ms / 1000).toFixed(4)) + tr(l)(' s', ' 秒')
export function barHeight(r: Slip, peak: number) {
  return isSample(r) && peak > 0 ? Math.max(4, Math.min(100, Math.round((100 * r.ms) / peak))) : 0
}
