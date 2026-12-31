import { useId, useLayoutEffect, useRef, useState } from 'preact/hooks'
import { batchGroup, describeBatch, hourlyRate, projectBatch } from './batch.ts'
import { tr } from './format.ts'
import { Icon } from './icons.tsx'
import type { RunGroup } from './analysis.ts'
import type { BatchMode, Currency } from './batch.ts'
import type { Lang, Slip } from './records.ts'

type Props = { rows: readonly Slip[]; lang: Lang; demo?: boolean }

export function BatchPlan({ rows, lang, demo = false }: Props) {
  const group = batchGroup(rows)
  return group && <Planner group={group} lang={lang} demo={demo} />
}

function Planner({ group, lang: l, demo }: { group: RunGroup; lang: Lang; demo: boolean }) {
  const t = tr(l)
  const id = useId()
  const [mode, choose] = useState<BatchMode>('runs')
  const [targets, update] = useState({ runs: '10', minutes: '60' })
  const [unit, select] = useState<Currency>(l === 'zh' ? 'CNY' : 'USD')
  // Each currency has a separate manual rate. Changing languages never converts a price.
  const [prices, setPrices] = useState({ CNY: '', USD: '' })
  const rate = hourlyRate(prices[unit])
  const plan = projectBatch(group, mode, targets[mode])
  const result = plan && describeBatch(plan, l, rate ?? null, unit, demo)
  const text = rate !== undefined && result ? result.text : ''
  const [copied, feedback] = useState<'' | 'copied' | 'manual'>('')
  const revision = useRef(0)
  useLayoutEffect(() => {
    feedback('')
    return () => {
      revision.current++
    }
  }, [text, unit])
  const copy = async () => {
    if (!text) return
    const request = ++revision.current
    try {
      await navigator.clipboard.writeText(text)
      if (request === revision.current) feedback('copied')
    } catch {
      if (request === revision.current) feedback('manual')
    }
  }
  const byRuns = mode === 'runs'
  return (
    <details class="batch-plan">
      <summary>
        <span class="batch-name">
          <Icon name="timer" size={15} />
          {t('Batch planner', '批量计划')}
        </span>
        {result && (
          <span aria-hidden="true" class="batch-teaser">
            {result.job} ≈ {result.estimate}
          </span>
        )}
      </summary>
      <div class="batch-body">
        <div class="batch-controls">
          <div class="batch-modes" role="group" aria-label={t('Plan by', '估算方式')}>
            <button type="button" aria-pressed={byRuns} onClick={() => choose('runs')}>
              {t('Run count', '按次数')}
            </button>
            <button type="button" aria-pressed={!byRuns} onClick={() => choose('minutes')}>
              {t('Time limit', '按时间')}
            </button>
          </div>
          <label class="batch-field">
            {byRuns ? t('Runs to plan', '任务数') : t('Minutes available', '可用时间（分钟）')}
            <input
              type="text"
              inputMode={byRuns ? 'numeric' : 'decimal'}
              autoComplete="off"
              spellcheck={false}
              value={targets[mode]}
              aria-invalid={!plan}
              aria-describedby={plan ? undefined : id + '-target'}
              onInput={(e) => update({ ...targets, [mode]: e.currentTarget.value })}
            />
          </label>
          {!plan && (
            <p class="batch-error" id={id + '-target'}>
              {byRuns
                ? t('Enter 1 to 1,000,000 whole runs.', '请输入 1 到 1,000,000 之间的整数。')
                : t(
                    'Enter 0.001 to 1,000,000 minutes, up to 3 decimals.',
                    '请输入 0.001 至 1,000,000 分钟，最多三位小数。',
                  )}
            </p>
          )}
          <label class="batch-field" for={id + '-rate'}>
            {t('Hourly rate (optional)', '每小时单价（可选）')}
          </label>
          <div class="batch-price">
            <select
              value={unit}
              aria-label={t('Currency', '币种')}
              onChange={(e) => select(e.currentTarget.value as Currency)}
            >
              <option value="CNY">CNY</option>
              <option value="USD">USD</option>
            </select>
            <input
              type="text"
              id={id + '-rate'}
              inputMode="decimal"
              autoComplete="off"
              spellcheck={false}
              placeholder="—"
              value={prices[unit]}
              aria-invalid={rate === undefined}
              aria-describedby={rate === undefined ? id + '-price' : undefined}
              onInput={(e) => setPrices({ ...prices, [unit]: e.currentTarget.value })}
            />
          </div>
          {rate === undefined && (
            <p class="batch-error" id={id + '-price'}>
              {t(
                'Use 0 to 100,000 with up to 4 decimals, or leave blank.',
                '请输入 0 至 100,000，最多四位小数，也可留空。',
              )}
            </p>
          )}
        </div>
        <div class="batch-results" role="status" aria-atomic="true">
          {plan && result && (
            <>
              <p class="batch-basis">{result.basis}</p>
              <div class="batch-primary">
                <span>{byRuns ? t('Estimated time', '预计用时') : t('Full runs', '预计可完成')}</span>
                <strong class="batch-estimate">{result.estimate}</strong>
              </div>
              {plan.budgetMs !== null && (
                <>
                  <div class="batch-usage" aria-hidden="true">
                    <span style={{ width: (100 * plan.median.ms) / plan.budgetMs + '%' }} />
                  </div>
                  <p class="batch-used">{result.used}</p>
                </>
              )}
              <dl class="batch-stats">
                <div>
                  <dt>{t('At fastest pace', '按最快用时')}</dt>
                  <dd>{result.fastest}</dd>
                </div>
                <div>
                  <dt>{t('At slowest pace', '按最慢用时')}</dt>
                  <dd>{result.slowest}</dd>
                </div>
                {result.cost && (
                  <div class="batch-quote">
                    <dt>{t('Estimated cost', '预计费用')}</dt>
                    <dd>{result.cost}</dd>
                  </div>
                )}
              </dl>
            </>
          )}
        </div>
      </div>
      {result && (
        <div class="batch-footer">
          <p>{result.note}</p>
          <button type="button" class="batch-copy" disabled={!text} onClick={copy}>
            <Icon name="copy" size={15} />
            {t('Copy plan', '复制计划')}
          </button>
        </div>
      )}
      <div class="announce" role="status">
        {copied === 'copied' && t('Plan copied', '已复制计划')}
        {copied === 'manual' && t('Select and copy the plan below.', '请选中下方计划并复制。')}
      </div>
      {copied === 'manual' && text && (
        <textarea
          readOnly
          spellcheck={false}
          class="manual"
          aria-label={t('Batch plan', '批量计划内容')}
          value={text}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </details>
  )
}
