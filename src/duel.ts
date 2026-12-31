import type { ComparisonReason, RunGroup } from './analysis.ts'
import { analyze, compareEvidence } from './analysis.ts'
import { inputLabel, originLabel, tr } from './format.ts'
import type { Lang, Slip } from './records.ts'
import { clean, gpuLabel, modelLabel, pack, redact, size } from './records.ts'

type Source = 0 | 1 | 2
export type Series = Omit<RunGroup, 'indices'> & {
  key: string
  source: Source
  ordinal: number
  sample: Slip
  times: number[]
}
export type Picks = [string, string]

// Keep file boundaries even when conditions match. The key belongs to component
// state only, never to an HTML attribute, a URL, a report or browser storage.
export function seriesFor(rows: readonly Slip[], source: Source = 0): Series[] {
  return analyze(rows).groups.map(({ indices, ...stats }, i) => {
    const sample = clean(rows[indices[0]])
    return {
      ...stats,
      source,
      ordinal: i + 1,
      sample,
      key: source + '/' + pack({ ...sample, ms: 1 }),
      times: indices
        .slice()
        .reverse()
        .map((index) => rows[index].ms),
    }
  })
}

// A group keeps its role if a new capture promotes another group to first place.
export function pickSeries(local: Series[], peer: Series[] | undefined, picks?: Picks) {
  const reversed = peer?.some((s) => s.key === picks?.[0])
  const left = peer && reversed ? peer : local
  const right = peer ? (reversed ? local : peer) : local
  // When opening two files, the newest group may exist in only one of them.
  // Prefer their first matched pair until the user makes a different choice.
  const initial =
    peer && !picks
      ? left.find((s) => right.some((r) => compareEvidence(s.sample, r.sample).comparable))
      : undefined
  const a =
    left.find((s) => s.key === picks?.[0]) ??
    initial ??
    left.find((s) => s.key !== picks?.[1]) ??
    left[0]
  if (!a) return null
  const options = right.filter((s) => s.key !== a.key)
  const b =
    options.find((s) => s.key === picks?.[1]) ??
    options.find((s) => compareEvidence(a.sample, s.sample).comparable) ??
    options.find((s) => s.sample.kind === a.sample.kind) ??
    options[0]
  if (!b) return null
  return { a, b, left, right }
}

export function difference(a: Series, b: Series) {
  const { comparable, reasons } = compareEvidence(a.sample, b.sample)
  const deltaMs = a.sample.kind === b.sample.kind ? b.medianMs - a.medianMs : null
  return {
    comparable,
    reasons,
    deltaMs,
    percent: deltaMs === null ? null : (100 * deltaMs) / a.medianMs,
    overlap: Math.max(a.fastestMs, b.fastestMs) <= Math.min(a.slowestMs, b.slowestMs),
  }
}

export function seconds(ms: number, l: Lang) {
  // All input times are in whole milliseconds. Medians and their deltas can
  // land at half-milliseconds, including a 0.0005 s change.
  return ms / 1000 + tr(l)(' s', ' 秒')
}
export function interval(s: Series, l: Lang) {
  return s.fastestMs / 1000 + '–' + seconds(s.slowestMs, l)
}

function relative(percent: number) {
  if (!percent) return '0%'
  const sign = percent > 0 ? '+' : '−'
  if (Math.abs(percent) < 0.1) return '<0.1%'
  const value = Math.abs(percent).toLocaleString('en-US', { maximumFractionDigits: 1 })
  return sign + value + '%'
}
export function seriesLabel(s: Series, l: Lang) {
  const t = tr(l)
  return (s.source ? t('File ', '文件 ') + s.source + ' · ' : '') + t('Group ', '组 ') + s.ordinal
}

type Field = { label: string; a: string; b: string; changed: boolean }

export function describeDuel(a: Series, b: Series, l: Lang, hide: boolean, demo = false) {
  const t = tr(l)
  const { comparable, reasons, deltaMs, percent, overlap } = difference(a, b)
  const first = redact(a.sample, hide),
    second = redact(b.sample, hide)
  const fields: Field[] = []
  const field = (label: string, reason: ComparisonReason, value: (r: Slip) => string | number) => {
    const va = String(value(first)),
      vb = String(value(second))
    // A hardware mismatch must still be called out when the names are hidden.
    const changed = reasons.includes(reason) && (reason === 'hardware' || va !== vb)
    fields.push({ label, a: va, b: vb, changed })
  }
  const device = (r: Slip) => gpuLabel(r, l) + (r.ram ? t(' · RAM ', ' · 内存 ') + r.ram + ' GB' : '')
  const video = (r: Slip) =>
    [
      r.duration && r.duration + t(' s', ' 秒'),
      r.frames && r.frames + t(' frames', ' 帧'),
      r.fps && r.fps + t(' fps', ' 帧/秒'),
    ]
      .filter(Boolean)
      .join(' · ') || '—'
  field(t('Media', '输出类型'), 'media', (r) =>
    r.kind === 'video' ? t('Video', '视频') : t('Image', '图片'),
  )
  field(t('Model', '模型'), 'model', (r) => modelLabel(r, l))
  field(t('Input', '输入'), 'task', (r) => inputLabel(r, l))
  field(t('Hardware', '硬件'), 'hardware', device)
  field(t('Size', '画面尺寸'), 'size', size)
  if (first.kind === 'video' || second.kind === 'video' || reasons.includes('video'))
    field(t('Video', '视频规格'), 'video', video)
  field(t('Steps', '采样步数'), 'sampling', (r) => r.steps)
  field(t('Samplers', '采样器数'), 'sampling', (r) => r.samplers)
  field(t('Cache hits', '缓存节点数'), 'cache', (r) => r.cached)
  field(t('Source', '参数来源'), 'evidence', (r) => originLabel(r, l))
  field(t('Checked', '已核对'), 'evidence', (r) => (r.confirmed ? t('Yes', '是') : t('No', '否')))

  const change =
    deltaMs === null || percent === null
      ? ''
      : (deltaMs > 0 ? '+' : deltaMs < 0 ? '−' : '') +
        seconds(Math.abs(deltaMs), l) +
        ' (' +
        relative(percent) +
        ')'
  const range = !change
    ? ''
    : overlap
      ? t('Ranges overlap', '用时范围有重叠')
      : t('Ranges do not overlap', '用时范围无重叠')
  const note = !change
    ? t(
        'Image and video runs are shown separately. No time difference is calculated.',
        '图片与视频任务分开展示，不计算用时差。',
      )
    : comparable
      ? t(
          'Recorded settings match. Actual workflows and cached nodes may still differ.',
          '记录条件一致，实际工作流和缓存节点仍可能不同。',
        )
      : t(
          'Settings differ. The gap measures elapsed time only.',
          '记录条件不同，用时差无法说明快慢的原因。',
        )
  const caution = t(
    'Queue time excluded. No significance test was performed.',
    '不含排队时间，未做显著性检验。',
  )
  const title = t('Median change (B − A)', '中位数变化（B − A）')
  const report = [
    t('**RenderSlip · ComfyUI group comparison**', '**RenderSlip · ComfyUI 两组复测对比**') +
      ' · ' +
      (demo ? t('Sample data', '示例数据') : t('Self-reported', '用户自报')),
    '',
    '| ' + t('Field', '字段') + ' | A · ' + seriesLabel(a, l) + ' | B · ' + seriesLabel(b, l) + ' |',
    '| --- | --- | --- |',
    ...[
      [t('Runs', '次数'), a.count, b.count],
      [t('Median', '中位数'), seconds(a.medianMs, l), seconds(b.medianMs, l)],
      [t('Range', '范围'), interval(a, l), interval(b, l)],
      ...fields.map((f) => [f.changed ? '**' + f.label + '**' : f.label, f.a, f.b]),
    ].map((row) => '| ' + row.join(' | ') + ' |'),
    '',
    ...(change ? ['**' + title + '** ' + change + ' · ' + range, ''] : []),
    note + ' ' + caution,
    ...(hide && reasons.includes('hardware')
      ? ['', t('Hardware differs. Device details are hidden.', '两组硬件不同，设备信息已隐藏。')]
      : []),
    '',
    t('**Individual times in seconds, oldest first**', '**每次用时（秒，从早到晚）**'),
    '',
    ...[a, b].map(
      (s, i) => '- ' + (i ? 'B' : 'A') + ' · ' + s.times.map((ms) => ms / 1000).join(' · '),
    ),
  ].join('\n')
  return { fields, title, change, range, note, caution, report }
}
