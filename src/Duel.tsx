import type { ComponentChildren } from 'preact'
import { DuelCard } from './DuelCard.tsx'
import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { describeDuel, interval, pickSeries, seconds, seriesFor, seriesLabel } from './duel.ts'
import type { Picks, Series } from './duel.ts'
import { tr } from './format.ts'
import { gpuLabel, modelLabel, size } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { Icon } from './icons.tsx'

type Props = {
  rows: readonly Slip[]
  peer?: readonly Slip[]
  lang: Lang
  hidden?: boolean
  demo?: boolean
  guide?: (hidden: boolean) => ComponentChildren
  onPrivacy: (hidden: boolean) => void
}

function GroupMenu({
  s,
  groups,
  side,
  lang,
  hide,
  choose,
}: {
  s: Series
  groups: Series[]
  side: 'A' | 'B'
  lang: Lang
  hide: boolean
  choose: (s: Series) => void
}) {
  const t = tr(lang)
  return (
    <label class={'duel-set duel-' + side}>
      <span>
        <b>{side}</b>
        {side === 'A' ? t('Baseline', '基准') : t('Comparison', '对照')}
        {s.source !== 0 && <em>{t('File ', '文件 ') + s.source}</em>}
      </span>
      <select
        aria-label={t('Group ', '复测组 ') + side}
        value={s.ordinal}
        disabled={groups.length === 1}
        onChange={(e) => choose(groups[e.currentTarget.selectedIndex])}
      >
        {groups.map((g) => {
          const r = g.sample
          // Keep a common two-group pick readable on a phone. Add another
          // distinguishing field only when model and step count coincide.
          const peers = groups.filter(
            ({ key, sample }) =>
              key !== g.key && sample.family === r.family && sample.steps === r.steps,
          )
          const hint = !peers.length
            ? ''
            : !hide && peers.some((v) => v.sample.device !== r.device || v.sample.vram !== r.vram)
              ? gpuLabel(r, lang)
              : peers.some((v) => size(v.sample) !== size(r))
                ? size(r)
                : peers.some((v) => v.sample.cached !== r.cached)
                  ? r.cached + t(' cache hits', ' 个缓存节点')
                  : seconds(g.medianMs, lang)
          return (
            <option key={g.ordinal} value={g.ordinal}>
              {['#' + g.ordinal, modelLabel(r, lang), r.steps + t(' steps', ' 步'), hint]
                .filter(Boolean)
                .join(' · ')}
            </option>
          )
        })}
      </select>
    </label>
  )
}

// One horizontal scale for both sets. In a dense cluster move points vertically,
// never along the time axis. Tied observations still have distinct marks.
function Rail({
  s,
  side,
  low,
  high,
  lang,
}: {
  s: Series
  side: 'A' | 'B'
  low: number
  high: number
  lang: Lang
}) {
  const t = tr(lang)
  const x = (ms: number) => (low === high ? 50 : (100 * (ms - low)) / (high - low))
  const clusters: number[][] = []
  for (const ms of s.times.slice().sort((a, b) => a - b)) {
    const pct = x(ms)
    const cluster = clusters.at(-1)
    if (!cluster || pct - cluster[0] >= 6) clusters.push([pct])
    else cluster.push(pct)
  }
  const depth = Math.max(...clusters.map((cluster) => cluster.length))
  const stride = depth > 12 ? 6 : 11
  const height = 24 + depth * stride
  const dots = clusters.flatMap((cluster) =>
    cluster.map((pct, i) => ({ pct, offset: (i - (cluster.length - 1) / 2) * stride })),
  )
  const times = s.times.map((ms) => ms / 1000).join(' · ')
  return (
    <div class={'duel-row duel-' + side}>
      <div class="duel-markhead">
        <b>{side}</b>
        <strong class="duel-value">{seconds(s.medianMs, lang)}</strong>
        <span>
          {s.count + t(' runs', ' 次')} · {interval(s, lang)}
        </span>
      </div>
      <div
        class="duel-rail"
        role="img"
        style={{ height }}
        aria-label={side + t(' · seconds, oldest first · ', ' · 每次用时（秒，从早到晚） · ') + times}
      >
        {high !== low && <div class="duel-grid" />}
        <div
          class="duel-span"
          style={{ left: x(s.fastestMs) + '%', right: 100 - x(s.slowestMs) + '%' }}
        />
        <div class="duel-med" style={{ left: x(s.medianMs) + '%' }} />
        {dots.map(({ pct, offset }, i) => (
          <i key={i} style={{ left: pct + '%', top: 'calc(50% + ' + offset + 'px)' }} />
        ))}
      </div>
    </div>
  )
}

function Report({
  text,
  lang,
  hide,
  onMask,
}: {
  text: string
  lang: Lang
  hide: boolean
  onMask: (v: boolean) => void
}) {
  const t = tr(lang)
  const [notice, status] = useState('')
  const generation = useRef(0)
  const manual = useRef<HTMLDetailsElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    status('')
    return () => {
      generation.current++
    }
  }, [text])
  async function copy() {
    const token = ++generation.current
    status('')
    try {
      await navigator.clipboard.writeText(text)
      if (token === generation.current) status(t('Comparison copied', '已复制对比报告'))
    } catch {
      if (token !== generation.current) return
      status(t('Copy the selected Markdown below.', '请手动复制下方已选中的 Markdown。'))
      if (manual.current) manual.current.open = true
      box.current?.focus()
      box.current?.select()
    }
  }
  return (
    <>
      <div class="duel-actions">
        <label class="choice">
          <input type="checkbox" checked={hide} onChange={(e) => onMask(e.currentTarget.checked)} />
          {t('Hide device and memory', '隐藏设备和内存')}
        </label>
        <button class="primary" type="button" onClick={copy}>
          <Icon name="copy" size={16} />
          {t('Copy comparison', '复制对比报告')}
        </button>
      </div>
      <p role="status" class="announce">
        {notice}
      </p>
      <details ref={manual}>
        <summary>{t('Markdown preview', '预览 Markdown')}</summary>
        <textarea
          ref={box}
          class="manual"
          aria-label={t('Comparison Markdown', '对比报告 Markdown')}
          readOnly
          spellcheck={false}
          value={text}
          onFocus={(e) => e.currentTarget.select()}
        />
      </details>
    </>
  )
}

export function Duel({
  rows,
  peer,
  lang: l,
  hidden: hide = false,
  demo = false,
  guide,
  onPrivacy,
}: Props) {
  const t = tr(l)
  const [picks, setPicks] = useState<Picks>()
  const local = seriesFor(rows, peer ? 1 : 0)
  const remote = peer ? seriesFor(peer, 2) : undefined
  const picked = pickSeries(local, remote, picks)
  const aKey = picked?.a.key,
    bKey = picked?.b.key
  useLayoutEffect(() => {
    if (aKey !== picks?.[0] || bKey !== picks?.[1]) setPicks(aKey && bKey ? [aKey, bKey] : undefined)
  }, [aKey, bKey])
  if (!picked) {
    const source = remote ? (local.length ? 2 : 1) : null
    return (
      <p class="hint duel-empty" role="status">
        {source
          ? t('File ' + source + ' has no repeat group.', '文件 ' + source + ' 中没有合格的复测组。')
          : t('Choose two repeat groups.', '需要两组复测记录。')}{' '}
        {t(
          'Each group needs at least two sampling runs with matching settings and visible hardware.',
          '每组至少需要两次记录条件一致的采样，且需保留设备信息。',
        )}
      </p>
    )
  }
  const { a, b, left, right } = picked
  const { fields, title, change, range, note, caution, report } = describeDuel(a, b, l, hide, demo)
  const changed = fields.filter((f) => f.changed)
  const low = Math.min(a.fastestMs, b.fastestMs)
  const high = Math.max(a.slowestMs, b.slowestMs)
  const swap = () => setPicks([b.key, a.key])

  return (
    <>
      <section class="duel" aria-label={t('Repeat group comparison', '两组复测对比')}>
        <div class="duel-picker">
          <GroupMenu
            s={a}
            groups={left}
            side="A"
            lang={l}
            hide={hide}
            choose={(s) => (s.key === b.key ? swap() : setPicks([s.key, b.key]))}
          />
          <button
            type="button"
            class="duel-swap"
            aria-label={t('Swap groups', '交换两组')}
            title={t('Swap groups', '交换两组')}
            onClick={swap}
          >
            <Icon name="swap" size={18} />
          </button>
          <GroupMenu
            s={b}
            groups={right}
            side="B"
            lang={l}
            hide={hide}
            choose={(s) => (s.key === a.key ? swap() : setPicks([a.key, s.key]))}
          />
        </div>
        <figure class="duel-figure">
          <figcaption>
            <strong>{t('Execution time', '执行用时')}</strong>
            <span>
              <i /> {t('Run', '每次用时')} <b /> {t('Median', '中位数')}
            </span>
          </figcaption>
          <Rail s={a} side="A" lang={l} low={low} high={high} />
          <Rail s={b} side="B" lang={l} low={low} high={high} />
          <div class={'duel-axis' + (low === high ? ' flat' : '')}>
            <span>{seconds(low, l)}</span>
            {high !== low && (
              <>
                <span>{seconds((low + high) / 2, l)}</span>
                <span>{seconds(high, l)}</span>
              </>
            )}
          </div>
        </figure>
        <div class="duel-finding" aria-live="polite" aria-atomic="true">
          {change && (
            <div>
              <span>{title}</span>
              <strong class="duel-change">{change}</strong>
              <small>{range}</small>
            </div>
          )}
          <p>
            {note} {caution}
          </p>
        </div>
        {changed.length > 0 && (
          <table class="duel-fields">
            <thead>
              <tr>
                <th scope="col">{t('Differences', '差异项')}</th>
                <th scope="col">A</th>
                <th scope="col">B</th>
              </tr>
            </thead>
            <tbody>
              {changed.map((f) => (
                <tr key={f.label}>
                  <th scope="row">{f.label}</th>
                  <td>{f.a}</td>
                  <td>{f.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {fields.some((f) => !f.changed) && (
          <details>
            <summary>{t('Shared settings', '相同条件')}</summary>
            <dl class="duel-shared">
              {fields
                .filter((f) => !f.changed)
                .map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
            </dl>
          </details>
        )}
        <details>
          <summary>{t('Every run, oldest first', '每次用时，从早到晚')}</summary>
          {[a, b].map((s, i) => (
            <div key={i} class="duel-observations">
              <b>{(i ? 'B' : 'A') + ' · ' + seriesLabel(s, l)}</b>
              <p>{s.times.map((ms) => seconds(ms, l)).join(' · ')}</p>
            </div>
          ))}
        </details>
        <Report lang={l} text={report} hide={hide} onMask={onPrivacy} />
      </section>
      <div class="duel-export">
        <DuelCard a={a} b={b} lang={l} hide={hide} demo={demo} report={report} />
        {guide?.(hide)}
      </div>
    </>
  )
}
