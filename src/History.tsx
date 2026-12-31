import { BatchPlan } from './BatchPlan.tsx'
import { FileReport, RunStrip } from './RunStrip.tsx'
import { GroupLab } from './GroupLab.tsx'
import type { SessionTab } from './GroupLab.tsx'
import { ShareGroup } from './GroupShare.tsx'
import { useState } from 'preact/hooks'
import { analyze, missingFields } from './analysis.ts'
import type { RunGroup } from './analysis.ts'
import type { Entry } from './session.ts'
import type { Lang, Slip } from './records.ts'
import { gpuLabel, isSample, isTimed, modelLabel, timeText } from './records.ts'
import { originLabel, inputLabel, setting, tr } from './format.ts'
import { emptyQuery, filterRows, alignedWindow, firstAndLast } from './journal.ts'
import type { Query, Filter, Sort } from './journal.ts'
import { Icon } from './icons.tsx'

type ListProps = {
  rows: Entry[]
  lang: Lang
  current?: number
  pinned?: number | null
  onSelect: (row: Entry) => void
}
export function RunList({ rows, lang: l, current, pinned, onSelect }: ListProps) {
  const t = tr(l)
  return (
    <ul class="runlist">
      {rows.map((e) => {
        const r = e.slip,
          pin = e.key === pinned
        const extra = isSample(r)
          ? r.confirmed
            ? t('Checked', '已核对')
            : ''
          : isTimed(r)
            ? t('Export', '仅处理')
            : ''
        return (
          <li key={e.key}>
            <button
              type="button"
              aria-current={e.key === current ? 'true' : undefined}
              onClick={() => onSelect(e)}
            >
              <span class={'r-status ' + r.status} aria-hidden="true" />
              <span>
                <span class="r-line">
                  <b>{modelLabel(r, l)}</b>
                  <strong>{timeText(r, l)}</strong>
                </span>
                <span class="r-detail">{[setting(r, l), extra].filter(Boolean).join(' · ')}</span>
                {pin && (
                  <span class="pin-tag">
                    <Icon name="pin" size={13} />
                    {t('Baseline A', '基准 A')}
                  </span>
                )}
              </span>
              <Icon name="next" size={14} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
export function History({
  rows,
  lang: l,
  query,
  change,
  onExport,
  reportPreview,
  ...list
}: ListProps & {
  query: Query
  change: (next: Query) => void
  onExport?: (visible: Entry[]) => void
  reportPreview?: { masked: boolean; mask: (v: boolean) => void; demo: boolean }
}) {
  const t = tr(l)
  const shown = filterRows(rows, query)
  const chronological = alignedWindow(rows, query)
  const filters: [Filter, string][] = [
    ['all', t('All runs', '全部记录')],
    ['sampled', t('Sampling runs', '含采样')],
    ['checked', t('Checked runs', '已核对')],
    ['video', t('Video', '视频')],
    ['image', t('Image', '图片')],
    ['exported', t('Media export', '仅处理')],
    ['cached', t('Cache hits', '复用缓存')],
    ['review', t('Needs review', '待核对')],
    ['stopped', t('Failed or stopped', '异常和中断')],
  ]
  return (
    <section class="journal">
      <div class="filters">
        <label class="find">
          <Icon name="search" size={16} />
          <input
            type="search"
            value={query.text}
            maxLength={96}
            autoComplete="off"
            spellcheck={false}
            placeholder={t('Model, GPU or size', '搜索模型、设备或尺寸')}
            aria-label={t('Search runs', '搜索记录')}
            onInput={(e) => change({ ...query, text: e.currentTarget.value })}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query.text) {
                e.stopPropagation()
                e.preventDefault()
                change({ ...query, text: '' })
              }
            }}
          />
        </label>
        <select
          aria-label={t('Filter runs', '筛选记录')}
          value={query.filter}
          onChange={(e) => change({ ...query, filter: e.currentTarget.value as Filter })}
        >
          {filters.map(([v, name]) => (
            <option key={v} value={v}>
              {name}
            </option>
          ))}
        </select>
        <select
          aria-label={t('Sort runs', '记录排序')}
          value={query.sort}
          onChange={(e) => change({ ...query, sort: e.currentTarget.value as Sort })}
        >
          <option value="recent">{t('Latest first', '最新优先')}</option>
          <option value="oldest">{t('Oldest first', '最早优先')}</option>
          <option value="fastest">{t('Fast samples first', '采样用时升序')}</option>
        </select>
      </div>
      <div class="session-overview">
        <RunStrip rows={chronological} lang={l} onSelect={list.onSelect} />
        {reportPreview !== undefined && shown.length > 0 && (
          <FileReport rows={chronological} lang={l} {...reportPreview} />
        )}
      </div>
      <div class="list-legend">
        <span role="status">
          {l === 'zh'
            ? '显示 ' + shown.length + ' / ' + rows.length + ' 条'
            : shown.length + ' of ' + rows.length + ' runs'}
        </span>
        {(query.text || query.filter !== 'all' || query.sort !== 'recent') && (
          <button class="mini" onClick={() => change(emptyQuery)}>
            {t('Reset', '重置')}
          </button>
        )}
        {onExport && (
          <button class="mini" disabled={!shown.length} onClick={() => onExport(chronological)}>
            <Icon name="download" size={14} />
            {t('Export', '导出')}
          </button>
        )}
      </div>
      {shown.length ? (
        <RunList lang={l} rows={shown} {...list} />
      ) : (
        <p class="hint empty-message">
          {rows.length
            ? t(
                'No matching runs. Clear your search or change the filter.',
                '没有匹配记录，请清除搜索或更换筛选条件。',
              )
            : t('Saved results will appear here.', '执行结束后，记录会出现在这里。')}
        </p>
      )}
    </section>
  )
}

function exact(ms: number, l: Lang) {
  // Even-sized groups can have half-millisecond medians.
  return String(Number((ms / 1000).toFixed(4))) + tr(l)(' s', ' 秒')
}
function Plot({ rows, group, lang: l }: { rows: Entry[]; group: RunGroup; lang: Lang }) {
  const t = tr(l)
  const ordered = group.indices
    .slice()
    .reverse()
    .map((i) => rows[i].slip.ms)
  const [current, select] = useState<number | null>(null)
  const last = ordered.length - 1
  const active = current === null ? last : Math.min(current, last)
  const low = group.fastestMs,
    high = group.slowestMs
  // Use a line (not an area) across the *observed* range. Name both limits.
  const x = (i: number) => 10 + (240 * i) / last
  const y = (n: number) => (high === low ? 41 : 73 - (64 * (n - low)) / (high - low))
  const path = ordered.map((n, i) => (i ? 'L' : 'M') + x(i) + ',' + y(n)).join(' ')
  const mid = y(group.medianMs)
  const label =
    (l === 'zh'
      ? '第 ' + (active + 1) + ' / ' + ordered.length + ' 次'
      : 'Run ' + (active + 1) + ' of ' + ordered.length) +
    ' · ' +
    exact(ordered[active], l)
  return (
    <figure class="trend">
      <figcaption>
        <strong>{label}</strong>
        <span>{t('Median', '中位数')}</span>
      </figcaption>
      <div class="graph-area">
        <div class={'graph-labels' + (low === high ? ' flat' : '')}>
          <span>{exact(high, l)}</span>
          {low !== high && <span>{exact(low, l)}</span>}
        </div>
        <div class="trace">
          <svg
            viewBox="0 0 260 82"
            preserveAspectRatio="none"
            role="img"
            aria-label={
              t('Execution times, oldest first', '按执行顺序排列的用时') +
              ' · ' +
              ordered.map((n) => exact(n, l)).join(', ')
            }
          >
            <path
              d={'M0 73H260 M0 41H260 M0 9H260'}
              stroke="var(--line)"
              stroke-width="1"
              fill="none"
              vector-effect="non-scaling-stroke"
            />
            <path
              d={'M0 ' + mid + 'H260'}
              stroke="var(--muted)"
              fill="none"
              stroke-dasharray="4 4"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
            <path
              d={'M' + x(active) + ' 4V78'}
              stroke="var(--accent)"
              opacity=".44"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
            <path
              d={path}
              fill="none"
              stroke="var(--accent)"
              stroke-width="2"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            />
            {ordered.map((n, i) => (
              <circle
                key={i}
                cx={x(i)}
                cy={y(n)}
                r={i === active ? 4.3 : ordered.length > 16 ? 2.1 : 3.5}
                fill={i === active ? 'var(--accent)' : 'var(--surface)'}
                stroke={i === active ? 'var(--surface)' : 'var(--accent)'}
                stroke-width="1.6"
                vector-effect="non-scaling-stroke"
              />
            ))}
          </svg>
          <input
            type="range"
            min="1"
            max={ordered.length}
            step="1"
            value={active + 1}
            aria-label={t('Inspect run time', '查看单次用时')}
            aria-valuetext={label}
            onInput={(e) => select(e.currentTarget.valueAsNumber - 1)}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse' || e.buttons) return
              const rect = e.currentTarget.getBoundingClientRect()
              const index = Math.round(
                ((((e.clientX - rect.left) / rect.width) * 260 - 10) / 240) * last,
              )
              select(Math.min(last, Math.max(0, index)))
            }}
          />
        </div>
        <div class="plot-range" aria-hidden="true">
          <span>{t('First', '最早')}</span>
          <span>{t('Latest', '最新')}</span>
        </div>
      </div>
    </figure>
  )
}
function Unmatched({ rows, lang: l, onSelect, groups }: ListProps & { groups: RunGroup[] }) {
  const used = new Set(groups.flatMap((g) => g.indices))
  const remaining = rows.filter((_, i) => !used.has(i))
  if (!remaining.length) return null
  const t = tr(l)
  const labels = {
    device: t('device unknown', '设备未识别'),
    hidden: t('device hidden', '设备已隐藏'),
    model: t('model family', '模型系列'),
    size: t('output size', '输出尺寸'),
    steps: t('steps', '采样步数'),
    length: t('video length', '成片时长'),
    input: t('input type', '输入方式'),
  }
  return (
    <details class="unmatched" open={!groups.length}>
      <summary>{t('Why runs are ungrouped', '哪些记录没有分组') + ' · ' + remaining.length}</summary>
      <ul>
        {remaining.map((row) => {
          const r = row.slip,
            gaps = missingFields(r)
          const why =
            r.status === 'cached'
              ? t('Change the seed to run sampling again', '更换种子，重新执行采样')
              : r.status === 'review'
                ? t('Insufficient evidence of a fresh output', '缺少本次新输出的证据')
                : r.status === 'exported'
                  ? t('No recognized sampling step', '没有识别到采样步骤')
                  : !isSample(r)
                    ? t('Stopped before a successful save', '未成功完成保存')
                    : r.files !== 1
                      ? t('Multiple files saved', '保存了多个文件')
                      : gaps.length
                        ? t('Check ', '请核对') +
                          gaps.map((f) => labels[f]).join(l === 'zh' ? '、' : ', ')
                        : t('No second run with these settings', '还没有记录条件一致的第二次采样')
          return (
            <li key={row.key}>
              <button onClick={() => onSelect(row)}>
                <span>
                  <b>
                    {modelLabel(r, l)} · {timeText(r, l)}
                  </b>
                  <span>{why}</span>
                </span>
                <Icon name="next" size={15} />
              </button>
            </li>
          )
        })}
      </ul>
    </details>
  )
}
type RepeatsProps = {
  onMask?: (hidden: boolean) => void
  hide?: boolean
  demo?: boolean
  rows: Entry[]
  lang: Lang
  onPair: (a: Entry, b: Entry) => void
  onSelect: (row: Entry) => void
  onExport?: (group: Entry[]) => void
  onDuel?: () => void
}
export function Repeats({
  rows,
  lang: l,
  onPair,
  onSelect,
  onExport,
  onDuel,
  onMask,
  hide = false,
  demo = false,
}: RepeatsProps) {
  const t = tr(l)
  const report = analyze(rows.map((e) => e.slip))
  return (
    <section class="repeats">
      <div class="sample-count">
        {[
          report.groups.length +
            t(report.groups.length === 1 ? ' repeat group' : ' repeat groups', ' 组复测'),
          report.singles
            ? report.singles + t(report.singles === 1 ? ' single' : ' singles', ' 条单次记录')
            : '',
          report.excluded ? report.excluded + t(' excluded', ' 条未纳入') : '',
        ]
          .filter(Boolean)
          .join(l === 'zh' ? '，' : ', ')}
      </div>
      {onDuel && report.groups.length > 0 && (
        <button class="group-launch full" onClick={onDuel}>
          <Icon name="groups" />
          {report.groups.length > 1
            ? t('Compare groups', '比较复测组')
            : t('Compare with a session', '与另一组记录对比')}
          <Icon name="next" size={14} />
        </button>
      )}
      {!report.groups.length && (
        <div class="empty-message">
          <Icon name="chart" size={29} />
          <h3>{t('Match two runs', '再做一次同条件测试')}</h3>
          <p class="hint">
            {t(
              'Use the same settings and change only the seed. A fully cached repeat has no new time. Check any missing output details.',
              '保持参数一致，只换种子再运行一次。完全复用缓存没有新计时。缺失的输出信息可以先核对补全。',
            )}
          </p>
        </div>
      )}
      {report.groups.map((group) => {
        const [a, b] = firstAndLast(rows, group.indices)!
        const r = b.slip
        const members = group.indices.map((i) => rows[i])
        return (
          <article key={a.key} class="group-report">
            <div class="group-heading">
              <h3>{modelLabel(r, l)}</h3>
              <span>{group.count + t(' runs', ' 次')}</span>
            </div>
            <p class="group-by">
              {gpuLabel(r, l)} · {setting(r, l)}
            </p>
            <p class="group-by">
              {[
                r.kind === 'video' ? inputLabel(r, l) : t('Image', '图片'),
                originLabel(r, l),
                r.confirmed ? t('Checked', '已核对') : '',
                String(r.cached) + t(r.cached === 1 ? ' cache hit' : ' cache hits', ' 个缓存节点'),
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <dl class="group-stats">
              <div>
                <dt>{t('Median', '中位数')}</dt>
                <dd>{exact(group.medianMs, l)}</dd>
              </div>
              <div>
                <dt>{t('Fastest', '最快')}</dt>
                <dd>{exact(group.fastestMs, l)}</dd>
              </div>
              <div>
                <dt>{t('Slowest', '最慢')}</dt>
                <dd>{exact(group.slowestMs, l)}</dd>
              </div>
            </dl>
            <Plot group={group} rows={rows} lang={l} />
            <div class="actions">
              <button onClick={() => onPair(a, b)}>
                <Icon name="compare" size={16} />
                {t('First vs last', '对比首尾')}
              </button>
              {onExport && (
                <button onClick={() => onExport(members)}>
                  <Icon name="download" size={16} />
                  {t('Export group', '导出本组')}
                </button>
              )}
            </div>
            <BatchPlan rows={members.map((e) => e.slip)} lang={l} demo={demo} />
            {!demo && <ShareGroup members={members} lang={l} hide={hide} onMask={onMask} />}
            <details>
              <summary>{t('Runs in this group', '本组记录')}</summary>
              <RunList lang={l} rows={members} onSelect={onSelect} />
            </details>
          </article>
        )
      })}
      <Unmatched rows={rows} groups={report.groups} lang={l} onSelect={onSelect} />
      <details class="repeat-rules" open={!report.groups.length && !report.excluded}>
        <summary>{t('How groups work', '分组规则')}</summary>
        <p class="hint">
          {t(
            'Only single-output sampling runs with a model, visible device, size and step count qualify. Video also needs an input type and length. Matching fields include cache count, media source and check status. No slow runs are discarded.',
            '仅纳入单文件采样，需有模型、可见设备、尺寸和步数。视频还需输入方式和时长。缓存数、参数来源和核对状态等也需一致。慢速结果不会被剔除。',
          )}
        </p>
        <p class="hint">
          {t(
            'Matching fields do not prove the workflows or cached nodes are identical. Compare the original settings before drawing conclusions.',
            '记录字段相符，仍可能使用了不同的工作流或缓存节点。判断变化原因前请核对原始设置。',
          )}
        </p>
      </details>
    </section>
  )
}

// An opened file has its own selection. It never enters the collector or tab storage.
export function FileHistory({
  rows,
  lang: l,
  onOpen,
  onPair,
  onClose,
  hide,
  onMask,
  active,
  pinned,
  startAt = 'runs',
  demo = false,
  other,
}: {
  active: boolean
  startAt?: SessionTab
  demo?: boolean
  other?: Slip[]
  pinned?: number
  onMask: (hidden: boolean) => void
  hide: boolean
  rows: Entry[]
  lang: Lang
  onOpen: (row: Entry) => void
  onPair: (a: Entry, b: Entry) => void
  onClose: () => void
}) {
  const [query, setQuery] = useState(emptyQuery)
  const [tab, setTab] = useState<SessionTab>(other ? 'groups' : startAt)
  const [peer, setPeer] = useState(other)
  if (!active) return null
  const t = tr(l)
  return (
    <section class="file-history">
      {!demo && (
        <>
          <div class="list-legend">
            <strong>
              {startAt === 'repeats'
                ? t('Shared group', '分享的复测组')
                : t('Session file', '本次打开的记录文件')}{' '}
              · {rows.length}
            </strong>
            <button class="mini" onClick={onClose}>
              {t('Close file', '关闭文件')}
              <Icon name="close" size={15} />
            </button>
          </div>
          <p class="hint">
            {t(
              'Local preview only. These runs stay outside your history.',
              '只在本地预览，不会合并到采集记录中。',
            )}
          </p>
          <div class="section-switch">
            <button aria-pressed={tab === 'runs'} onClick={() => setTab('runs')}>
              {t('Runs', '记录')}
            </button>
            <button aria-pressed={tab === 'repeats'} onClick={() => setTab('repeats')}>
              {t('Repeats', '复测')}
            </button>
            <button aria-pressed={tab === 'groups'} onClick={() => setTab('groups')}>
              {t('Groups', '组间对比')}
            </button>
          </div>
        </>
      )}
      {tab === 'groups' && !demo ? (
        <GroupLab
          rows={rows.map((e) => e.slip)}
          lang={l}
          hidden={hide}
          onMask={onMask}
          peer={peer}
          onPeer={setPeer}
        />
      ) : tab === 'repeats' && !demo ? (
        <Repeats
          hide={hide}
          onMask={onMask}
          rows={rows}
          lang={l}
          onPair={onPair}
          onSelect={onOpen}
          onDuel={() => setTab('groups')}
        />
      ) : (
        <History
          pinned={pinned}
          reportPreview={{ masked: hide, mask: onMask, demo }}
          rows={rows}
          lang={l}
          query={query}
          change={setQuery}
          onSelect={onOpen}
        />
      )}
    </section>
  )
}
