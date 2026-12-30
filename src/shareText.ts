import { delta, inputLabel, linkFor, originLabel, setting, tr } from './format.ts'
import { canShare, clean, gpuLabel, isFailed, isTimed, modelLabel, result } from './records.ts'
import type { Lang, Slip } from './records.ts'

// Keep the table readable in a GitHub issue without loading a hosted image.
// Callers supply the same redacted snapshot used for the preview and QR code.
export function markdown(input: Slip[], lang: Lang, demo = false) {
  if (!input.length || input.length > 2) throw Error('Expected one or two receipts')
  const rows = input.map(clean)
  if (!rows.every(canShare)) throw Error('Nothing to share')
  const t = tr(lang)
  const pair = rows.length === 2
  const label = demo ? t('Sample data', '示例数据') : t('Self-reported', '用户自报')
  const field = t('Field', '字段')
  const lines = [
    '**RenderSlip · ComfyUI** · ' + label,
    '',
    pair ? '| ' + field + ' | A | B |' : '| ' + field + ' | ' + t('Value', '数值') + ' |',
    pair ? '| --- | --- | --- |' : '| --- | --- |',
  ]
  const add = (name: string, value: (r: Slip) => string) => {
    const cells = rows.map(value)
    if (cells.some(Boolean))
      lines.push('| ' + [name, ...cells.map((s) => s || '—')].join(' | ') + ' |')
  }
  const seconds = (r: Slip) => r.ms / 1000 + t(' s', ' 秒')
  add(t('Status', '状态'), (r) => result(r, lang))
  add(t('Elapsed', '执行用时'), (r) => (isTimed(r) ? seconds(r) : ''))
  add(t('Until stopped', '停止前用时'), (r) => (isFailed(r) && r.ms ? seconds(r) : ''))
  add(t('Model', '模型'), (r) =>
    [modelLabel(r, lang), r.task !== 'other' && inputLabel(r, lang)].filter(Boolean).join(' · '),
  )
  add(t('Device', '设备'), (r) => gpuLabel(r, lang))
  add(t('Settings', '参数'), (r) => setting(r, lang))
  if (rows.some((r) => r.files > 1)) add(t('Saved files', '保存文件数'), (r) => String(r.files))
  add(t('Cache hits', '缓存节点数'), (r) => String(r.cached))
  add(t('Output', '输出依据'), (r) =>
    isTimed(r) ? originLabel(r, lang) + (r.confirmed ? t(' · Checked', ' · 已核对') : '') : '',
  )
  const difference = delta(rows, lang)
  if (difference)
    lines.push('', difference + t('. Settings and cache may differ.', '。设置和缓存状态可能不同。'))
  const action = demo
    ? t('Open sample', '查看示例')
    : pair
      ? t('Open comparison', '查看对比')
      : t('Open receipt', '查看票根')
  lines.push('', '[' + action + '](' + linkFor(rows, lang, demo) + ')')
  return lines.join('\n')
}
