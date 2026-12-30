import { analyze } from './analysis.ts'
import { inputLabel, originLabel, tr } from './format.ts'
import { gpuLabel, mediaLabel, modelLabel, redact, size } from './records.ts'
import type { Lang, Slip } from './records.ts'

// Input follows the sidebar's newest-first order. Check the original hardware
// before redacting so different machines can never collapse into a single run set.
export function repeatMarkdown(rows: Slip[], l: Lang, hide: boolean): string | null {
  const { groups } = analyze(rows)
  const group = groups[0]
  if (groups.length !== 1 || group.count !== rows.length) return null

  const t = tr(l)
  const r = redact(rows[0], hide)
  const unit = t(' s', ' 秒')
  const output = [
    size(r),
    mediaLabel(r, l),
    r.kind === 'video' && r.frames && r.frames + t(' frames', ' 帧'),
    r.kind === 'video' && r.fps && r.fps + t(' fps', ' 帧/秒'),
  ]
    .filter(Boolean)
    .join(' · ')
  const fields: [string, string | number][] = [
    [t('Model', '模型'), modelLabel(r, l) + (r.task === 'other' ? '' : ' · ' + inputLabel(r, l))],
    [t('Output', '输出'), output],
    [
      t('Device', '设备'),
      gpuLabel(r, l) + (r.ram ? t(' · System RAM ', ' · 系统内存 ') + r.ram + ' GB' : ''),
    ],
    [t('Steps', '采样步数'), r.steps],
    [t('Samplers', '采样器数'), r.samplers],
    [t('Cache hits', '缓存节点数'), r.cached],
    [
      t('Source', '参数来源'),
      originLabel(r, l) +
        (r.confirmed ? t(' · Checked', ' · 已核对') : t(' · Unchecked', ' · 未核对')),
    ],
    [t('Samples', '样本数'), group.count],
    [t('Median', '用时中位数'), group.medianMs / 1000 + unit],
    [t('Range', '用时范围'), group.fastestMs / 1000 + '–' + group.slowestMs / 1000 + unit],
  ]
  // Preserve half-millisecond medians, ties and outliers without sorting the raw series.
  const times = group.indices.map((i) => rows[i].ms / 1000).reverse()
  return [
    t(
      '**RenderSlip · ComfyUI repeat runs** · Self-reported',
      '**RenderSlip · ComfyUI 复测** · 用户自报',
    ),
    '',
    t('| Field | Value |', '| 字段 | 数值 |'),
    '| --- | --- |',
    ...fields.map(([key, value]) => '| ' + key + ' | ' + value + ' |'),
    '',
    t('**Elapsed seconds, oldest first** ', '**原始用时（秒，从早到晚）** ') + times.join(' · '),
    '',
    t(
      'Times exclude queueing. Recorded settings match, but workflows and cached nodes may differ.',
      '用时不含排队。记录的条件一致，实际工作流和命中缓存的节点仍可能不同。',
    ),
  ].join('\n')
}
