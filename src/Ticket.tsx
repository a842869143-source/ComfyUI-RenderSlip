import { useState } from 'preact/hooks'
import { compareEvidence } from './analysis.ts'
import type { ComparisonReason } from './analysis.ts'
import { contourSVG } from './art.ts'
import {
  duration,
  gpuLabel,
  isFailed,
  isTimed,
  mediaLabel,
  modelLabel,
  realTimeFactor,
  result,
  size,
} from './records.ts'
import type { Lang, Slip } from './records.ts'
import {
  classification,
  clockText,
  delta,
  inputLabel,
  metricLabel,
  originLabel,
  scale,
  shortOutput,
  timing,
  tr,
} from './format.ts'
import { Icon } from './icons.tsx'

export function Ribbon() {
  return <span aria-hidden="true" class="ribbon" dangerouslySetInnerHTML={{ __html: contourSVG }} />
}
export function detailRows(r: Slip, l: Lang): Array<[string, string]> {
  const t = tr(l)
  return [
    [t('Status', '状态'), result(r, l)],
    [t('Elapsed', '执行用时'), isTimed(r) ? r.ms / 1000 + t(' s', ' 秒') : '—'],
    [t('Model family', '模型系列'), modelLabel(r, l)],
    [t('Input', '输入方式'), r.task !== 'other' ? inputLabel(r, l) : '—'],
    [t('Device', '设备'), gpuLabel(r, l)],
    [t('System RAM', '系统内存'), r.ram ? r.ram + ' GB' : '—'],
    [
      t('Output type', '输出类型'),
      r.kind === 'video' ? t('Video', '视频') : r.kind === 'image' ? t('Image', '图片') : '—',
    ],
    [t('Dimensions', '画面尺寸'), size(r)],
    [t('Clip length', '成片时长'), r.duration ? mediaLabel(r, l) : '—'],
    [t('Frames', '帧数'), r.frames ? String(r.frames) : '—'],
    [t('FPS', '帧率'), r.fps ? String(r.fps) : '—'],
    [t('Steps', '采样步数'), r.steps ? String(r.steps) : '—'],
    [t('Samplers', '已识别采样器'), String(r.samplers)],
    [t('Cache hits', '缓存节点数'), String(r.cached)],
    [t('Saved files', '保存文件数'), String(r.files)],
    [t('Media data', '参数来源'), originLabel(r, l)],
    [t('Output checked', '运行者已核对'), r.confirmed ? t('Yes', '是') : t('No', '否')],
    [t('Until stopped', '停止前用时'), isFailed(r) && r.ms ? duration(r.ms, l) : '—'],
  ]
}
export function DataTable({
  rows,
  lang,
  diffOnly = false,
}: {
  rows: Slip[]
  lang: Lang
  diffOnly?: boolean
}) {
  const t = tr(lang)
  const a = detailRows(rows[0], lang)
  const b = rows[1] ? detailRows(rows[1], lang) : null
  const order = a.map((_, i) => i)
  if (b) order.sort((x, y) => Number(a[y][1] !== b[y][1]) - Number(a[x][1] !== b[x][1]))
  return (
    <table class={'data-table' + (b ? ' paired' : '')}>
      <thead>
        <tr>
          <th scope="col">{t('Field', '字段')}</th>
          <th scope="col">{b ? 'A' : t('Value', '数值')}</th>
          {b && <th scope="col">B</th>}
        </tr>
      </thead>
      <tbody>
        {order.map((i) => {
          const [k, v] = a[i]
          const other = b?.[i][1]
          if (diffOnly && b && v === other) return null
          if (v === '—' && (!other || other === '—')) return null
          return (
            <tr key={i} class={b && v !== other ? 'diff' : ''}>
              <th scope="row">{k}</th>
              <td>{v}</td>
              {b && <td>{other}</td>}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
export function Ticket({ row: r, lang: l, demo = false }: { row: Slip; lang: Lang; demo?: boolean }) {
  const t = tr(l)
  const factor = realTimeFactor(r)
  const clock = isTimed(r)
  const display = clock ? clockText(r.ms) : result(r, l)
  const showHint = clock && r.ms >= 60000
  const details = [
    [t('Device', '设备'), gpuLabel(r, l)],
    [
      t('Output', '输出'),
      [r.files > 1 ? shortOutput(r, l) : mediaLabel(r, l), size(r)]
        .filter((v) => v !== '—')
        .join('  ·  '),
    ],
    [
      t('Sampling', '采样'),
      [
        r.steps ? r.steps + t(' steps', ' 步') : '',
        r.fps ? r.fps + ' fps' : '',
        r.frames ? r.frames + t(' frames', ' 帧') : '',
      ]
        .filter(Boolean)
        .join(' · '),
    ],
    [t('Until stopped', '停止前用时'), isFailed(r) && r.ms ? duration(r.ms, l) : ''],
  ]
  return (
    <article class="ticket" data-status={r.status}>
      <div class="ticket-head">
        <Ribbon />
        <div class="ticket-kicker">
          <span>{demo ? t('DEMO', '示例') : metricLabel(r, l)}</span>
          {showHint && <span>{r.ms >= 3600000 ? 'HH:MM:SS' : 'MM:SS'}</span>}
        </div>
        <strong
          class={'digits' + (clock ? '' : ' wording') + (display.length > 6 ? ' longer' : '')}
          aria-label={clock ? duration(r.ms, l) : undefined}
        >
          {display}
        </strong>
        <div class="ticket-label">
          {modelLabel(r, l)}
          {r.task !== 'other' && (
            <>
              <i />
              {inputLabel(r, l)}
            </>
          )}
        </div>
      </div>
      <div class="ticket-body">
        <dl>
          {details.map(([label, value]) =>
            value ? (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ) : null,
          )}
        </dl>
        {factor !== null && (
          <div class="factor">
            <span>{t('Per second of video', '生成每秒视频')}</span>
            <strong>{(r.origin === 'graph' ? '≈ ' : '') + scale(factor) + t('s', ' 秒')}</strong>
          </div>
        )}
        <div class="tear" aria-hidden="true" />
        <div class="evidence">
          <span>
            <Icon name={r.confirmed ? 'check' : 'history'} size={14} />
            {r.confirmed
              ? t('Output checked', '已核对输出')
              : isTimed(r)
                ? originLabel(r, l)
                : t('Event log', '事件记录')}
          </span>
          <span>
            {r.status === 'review'
              ? t('Unverified', '证据不足')
              : r.cached
                ? t('Cached ', '缓存 ') + r.cached
                : t('No cache hits', '无缓存命中')}
          </span>
        </div>
      </div>
    </article>
  )
}
function reasonText(items: ComparisonReason[], l: Lang) {
  const t = tr(l)
  const labels: Record<ComparisonReason, string> = {
    'not-sampled': t('No successful sampling pair', '两条不都是成功采样'),
    'multiple-files': t('Batch output', '批量输出'),
    incomplete: t('Missing or hidden fields', '部分条件缺失或已隐藏'),
    media: t('Output type', '输出类型'),
    model: t('Model', '模型系列'),
    task: t('Input type', '输入方式'),
    hardware: t('Hardware', '硬件'),
    size: t('Dimensions', '画面尺寸'),
    video: t('Video length or rate', '视频规格'),
    sampling: t('Sampling settings', '采样参数'),
    cache: t('Cache count', '缓存数'),
    evidence: t('Source or review', '来源或核对状态'),
  }
  return items.map((x) => labels[x]).join(l === 'zh' ? '、' : ', ')
}
export function Comparison({ rows, lang: l }: { rows: Slip[]; lang: Lang }) {
  const t = tr(l)
  const diff = delta(rows, l)
  const max = Math.max(...rows.map((r) => r.ms))
  const { comparable, reasons, percent } = compareEvidence(rows[0], rows[1])
  const a = detailRows(rows[0], l)
  const n = detailRows(rows[1], l).filter(([, value], i) => a[i][1] !== value).length
  const [only, showOnly] = useState(true)
  const change =
    percent === null || !percent
      ? ''
      : Math.abs(percent) < 0.1
        ? '< 0.1%'
        : (percent > 0 ? '+' : '−') +
          Math.abs(percent).toLocaleString('en-US', { maximumFractionDigits: 1 }) +
          '%'
  return (
    <div class="comp">
      <div class="bars">
        {rows.map((r, i) => (
          <div key={i}>
            <div>
              <b>{i ? 'B' : 'A'}</b>
              <span>{modelLabel(r, l)}</span>
              <strong>{timing(r, l)}</strong>
            </div>
            {diff && (
              <span class="bar">
                <span style={{ width: (r.ms / max) * 100 + '%' }} />
              </span>
            )}
          </div>
        ))}
      </div>
      {diff && (
        <div class="delta-line">
          <strong class="delta">{diff}</strong>
          {change && (
            <span class="percent" title={t('Elapsed time relative to A', '用时相对 A 的变化')}>
              {change}
            </span>
          )}
        </div>
      )}
      <div class={'judgement' + (comparable ? ' match' : '')}>
        <Icon name={comparable ? 'check' : 'info'} size={16} />
        <span>
          {comparable
            ? t(
                'Recorded settings match. This does not establish identical workflows.',
                '已记录的条件一致，仍无法确认工作流完全相同。',
              )
            : !diff
              ? t(
                  'Timing comparison is off. Verify the output type, file count and run status.',
                  '输出类型、文件数或运行状态不适合直接计算用时差。',
                )
              : t(
                  'Raw time only. Check these conditions before interpreting the gap. ',
                  '仅比较实际用时，判断原因前请核对',
                ) +
                reasonText(reasons, l) +
                (l === 'zh' ? '。' : '')}
        </span>
      </div>
      {n > 0 ? (
        <div class="compare-controls">
          <strong>
            {l === 'zh' ? n + ' 项不同' : n + (n === 1 ? ' difference' : ' differences')}
          </strong>
          <label class="choice">
            <input
              type="checkbox"
              checked={only}
              onChange={(e) => showOnly(e.currentTarget.checked)}
            />
            {t('Changes only', '只看差异')}
          </label>
        </div>
      ) : (
        <p class="hint">{t('All displayed fields match.', '两条记录显示的字段相同。')}</p>
      )}
      <DataTable rows={rows} lang={l} diffOnly={only && n > 0} />
    </div>
  )
}
export function Evidence({ row, lang, demo = false }: { row: Slip; lang: Lang; demo?: boolean }) {
  const t = tr(lang)
  return (
    <>
      <p class="hint evidence-hint">
        {demo
          ? t('Tap Compare to see a 12-step example.', '点「对比」查看改为 12 步的示例。')
          : classification(row, lang)}
      </p>
      <details class="evidence-show">
        <summary>{t('Timing & details', '计时与详情')}</summary>
        <DataTable rows={[row]} lang={lang} />
        <p class="hint">
          {isTimed(row)
            ? t(
                'ComfyUI execution start to success, excluding queue wait. Includes loading and saving during the run.',
                '从 ComfyUI 开始执行算到成功，包含执行中的加载和保存，不含排队等待。',
              )
            : t(
                'Only runs with clear evidence of a fresh save count toward timing.',
                '仅对有新保存证据的成功任务计时。',
              )}
        </p>
      </details>
    </>
  )
}
