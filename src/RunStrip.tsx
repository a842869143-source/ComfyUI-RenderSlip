import { useLayoutEffect, useState } from 'preact/hooks'
import { save } from './Share.tsx'
import { tr } from './format.ts'
import { duration, isFailed, modelLabel, result, timeText } from './records.ts'
import { lane, laneTitle, lanes, summarize, barHeight } from './overview.ts'
import { Icon } from './icons.tsx'
import { makeReport } from './report.ts'
import type { Entry } from './session.ts'
import type { Lang, Slip } from './records.ts'

export function RunStrip({
  rows,
  lang: l,
  onSelect,
}: {
  rows: Entry[]
  lang: Lang
  onSelect: (entry: Entry) => void
}) {
  const t = tr(l)
  const [key, inspect] = useState<number | null>(null)
  const chosen = rows.some((e) => e.key === key)
  useLayoutEffect(() => {
    if (!chosen && key !== null) inspect(null)
  }, [chosen, key])
  if (rows.length < 2) return null
  const sorted = rows.slice().reverse()
  const total = summarize(sorted.map((e) => e.slip))
  const mark = chosen ? sorted.findIndex((e) => e.key === key) : sorted.length - 1
  const selected = sorted[mark]
  const caption = (entry: Entry, n: number) => {
    const r = entry.slip
    return [
      '#' + (n + 1),
      modelLabel(r, l),
      result(r, l),
      lane(r) === 'sampled' || r.status === 'exported' || (isFailed(r) && r.ms)
        ? duration(r.ms, l)
        : '',
    ]
      .filter(Boolean)
      .join(' · ')
  }
  const label = caption(selected, mark)
  return (
    <section class="run-strip" aria-label={t('Run timeline', '运行时间线')}>
      <header>
        <div>
          <span>{t('Total sampling run time', '含采样任务累计用时')}</span>
          <strong>{total.sampleMs ? duration(total.sampleMs, l) : '—'}</strong>
        </div>
        <div>
          <span>{t('Sampled', '含采样')}</span>
          <strong>
            {total.counts.sampled}
            <small> / {sorted.length}</small>
          </strong>
        </div>
      </header>
      <div
        class="strip-track"
        role="group"
        aria-label={t('Open a run, earliest first', '打开记录，从早到晚')}
      >
        {sorted.map((entry, i) => {
          const r = entry.slip
          const step = lane(r)
          return (
            <button
              key={entry.key}
              class={'strip-bar ' + step}
              type="button"
              title={caption(entry, i)}
              tabIndex={i === mark ? 0 : -1}
              aria-label={caption(entry, i)}
              data-mark={i === mark ? 'on' : undefined}
              onFocus={() => inspect(entry.key)}
              onPointerMove={(e) => {
                if (
                  e.pointerType === 'mouse' &&
                  !e.currentTarget.parentElement?.matches(':focus-within')
                )
                  inspect(entry.key)
              }}
              onClick={() => onSelect(entry)}
              onKeyDown={(e) => {
                const next =
                  e.key === 'ArrowRight'
                    ? Math.min(i + 1, sorted.length - 1)
                    : e.key === 'ArrowLeft'
                      ? Math.max(i - 1, 0)
                      : e.key === 'Home'
                        ? 0
                        : e.key === 'End'
                          ? sorted.length - 1
                          : null
                if (next === null) return
                e.preventDefault()
                e.stopPropagation()
                const el = e.currentTarget.parentElement?.children[next] as
                  HTMLButtonElement | undefined
                el?.focus()
              }}
            >
              <i
                style={step === 'sampled' ? { height: barHeight(r, total.peak) + '%' } : undefined}
              />
            </button>
          )
        })}
      </div>
      <button
        class="strip-focus"
        title={timeText(selected.slip, l)}
        onClick={() => onSelect(selected)}
      >
        <span>{label}</span>
        <Icon name="next" size={14} />
      </button>
      <div class="strip-keys">
        {lanes
          .filter((k) => total.counts[k])
          .map((k) => (
            <span key={k} class={k}>
              <i />
              {laneTitle(k, l)} {total.counts[k]}
            </span>
          ))}
      </div>
      <p class="hint">
        {t(
          'Only sampling times set bar height. Oldest on the left.',
          '柱高只表示含采样的任务用时，从左到右按执行顺序排列。',
        )}
      </p>
    </section>
  )
}

export function SaveReport({
  rows,
  lang: l,
  hidden,
  demo = false,
}: {
  rows: readonly Slip[]
  lang: Lang
  hidden: boolean
  demo?: boolean
}) {
  const t = tr(l)
  const [error, failed] = useState(false)
  const perform = () => {
    try {
      save(
        new Blob([makeReport(rows, l, hidden, demo)], { type: 'text/html;charset=utf-8' }),
        demo ? 'renderslip-example.html' : 'renderslip-report.html',
      )
      failed(false)
    } catch {
      failed(true)
    }
  }
  return (
    <div class="html-export">
      <button type="button" class="full" disabled={!rows.length} onClick={perform}>
        <Icon name="report" />
        {demo ? t('Save sample report', '保存示例报告') : t('Save HTML report', '保存 HTML 报告')}
      </button>
      <p class="hint">
        {error
          ? t('Report unavailable. Review the selection.', '报告生成失败，请检查所选记录。')
          : t(
              'Print or read offline. Includes every selected record.',
              '包含全部已选记录，可离线阅读或打印。',
            )}
      </p>
    </div>
  )
}
export function FileReport({
  rows,
  lang,
  masked,
  mask,
  demo,
}: {
  rows: Entry[]
  lang: Lang
  demo: boolean
  masked: boolean
  mask: (v: boolean) => void
}) {
  const t = tr(lang)
  return (
    <details class="file-report">
      <summary>
        {t('Printable report', '导出可打印报告')} · {rows.length}
      </summary>
      <label class="choice">
        <input type="checkbox" checked={masked} onChange={(e) => mask(e.currentTarget.checked)} />
        {t('Hide hardware in report', '报告中隐藏硬件信息')}
      </label>
      <SaveReport rows={rows.map((e) => e.slip)} hidden={masked} lang={lang} demo={demo} />
    </details>
  )
}
