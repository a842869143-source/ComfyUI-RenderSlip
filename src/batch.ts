import { analyze } from './analysis.ts'
import type { RunGroup } from './analysis.ts'
import { tr } from './format.ts'
import type { Lang, Slip } from './records.ts'

export type BatchMode = 'runs' | 'minutes'
export type Currency = 'CNY' | 'USD'
type Scenario = { runs: number; ms: number }

export function batchGroup(rows: readonly Slip[]) {
  const { groups } = analyze(rows)
  return groups.length === 1 && groups[0].count === rows.length ? groups[0] : null
}

function numberField(value: string) {
  return value.trim().normalize('NFKC')
}

// Empty means there is no quote. An explicit zero is a valid free run.
export function hourlyRate(value: string) {
  const raw = numberField(value)
  if (!raw) return null
  if (!/^(?:\d+(?:\.\d{0,4})?|\.\d{1,4})$/.test(raw) || Number(raw) > 100_000) return undefined
  return Number(raw)
}

export function projectBatch(group: RunGroup, mode: BatchMode, value: string) {
  const raw = numberField(value)
  const valid = mode === 'runs' ? /^\d+$/ : /^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/
  if (!valid.test(raw)) return null
  const target = Number(raw)
  if (target <= 0 || target > 1_000_000) return null
  // Integer milliseconds prevent 1.001 minutes becoming 60059.999… and losing a full job.
  // The half-ms median of even runs is exact. Never round it before scaling.
  const budgetMs = mode === 'minutes' ? Math.round(target * 60_000) : null
  const scenario = (unit: number): Scenario => {
    const runs = budgetMs === null ? target : Math.floor(budgetMs / unit)
    return { runs, ms: runs * unit }
  }
  return {
    budgetMs,
    samples: group.count,
    paceMs: group.medianMs,
    median: scenario(group.medianMs),
    fastest: scenario(group.fastestMs),
    slowest: scenario(group.slowestMs),
  }
}
type Batch = NonNullable<ReturnType<typeof projectBatch>>

export function span(ms: number, lang: Lang) {
  const zh = lang === 'zh'
  if (ms < 60_000) return ms / 1000 + (zh ? ' 秒' : ' s')
  const seconds = Math.round(ms / 1000)
  const part = (n: number, unit: string) => (n ? n + unit : '')
  return [
    part(Math.floor(seconds / 86400), zh ? ' 天' : 'd'),
    part(Math.floor(seconds / 3600) % 24, zh ? ' 小时' : 'h'),
    part(Math.floor(seconds / 60) % 60, zh ? ' 分' : 'm'),
    part(seconds % 60, zh ? ' 秒' : 's'),
  ]
    .filter(Boolean)
    .join(' ')
}

function quote(elapsed: number, rate: number, unit: Currency) {
  // Multiply half-milliseconds by the rate in ten-thousandths. Round once
  // per batch, even when binary floats would lose a half-cent (3 min at 0.7/h).
  const amount = BigInt(elapsed * 2) * BigInt(Math.round(rate * 10_000))
  const perCent = 7_200_000n * 100n
  if (amount > 0n && amount < perCent) return '< ' + unit + ' 0.01'
  const cents = (amount + perCent / 2n) / perCent
  return (
    unit + ' ' + (cents / 100n).toLocaleString('en-US') + '.' + String(cents % 100n).padStart(2, '0')
  )
}

// Use identical values on screen and on the clipboard. Do not include a device,
// a URL, clipboard input or free text in the plan.
export function describeBatch(
  plan: Batch,
  l: Lang,
  rate: number | null,
  unit: Currency,
  demo: boolean,
) {
  const t = tr(l)
  const runs = (n: number) => n.toLocaleString('en-US') + t(n === 1 ? ' run' : ' runs', ' 次')
  const total = (s: Scenario) => (plan.budgetMs === null ? span(s.ms, l) : runs(s.runs))
  const job = plan.budgetMs === null ? runs(plan.median.runs) : span(plan.budgetMs, l)
  const basis =
    t('Median of ' + runs(plan.samples), runs(plan.samples) + '用时中位数') +
    ' · ' +
    plan.paceMs / 1000 +
    t(' s', ' 秒')
  const estimate = total(plan.median)
  const fastest = total(plan.fastest)
  const slowest = total(plan.slowest)
  const used =
    plan.budgetMs === null
      ? ''
      : t('Run time ', '执行 ') +
        span(plan.median.ms, l) +
        ' · ' +
        t('Left ', '剩余 ') +
        span(plan.budgetMs - plan.median.ms, l)
  const cost = rate === null ? '' : quote(plan.median.ms, rate, unit)
  const note =
    t(
      'One run at a time. Excludes queue time. Actual times may vary.',
      '按串行执行估算，不含排队。实际用时可能有差异。',
    ) +
    (rate === null
      ? ''
      : t(
          ' Cost covers planned execution only. Billing rules may differ.',
          '费用只计预计执行时间，实际计费规则可能不同。',
        ))
  const text = [
    t('RenderSlip batch plan', 'RenderSlip 批量计划') +
      (demo ? t(' · Sample data', ' · 示例数据') : ''),
    basis,
    job + ' → ' + estimate,
    t('At fastest pace ', '按最快用时 ') + fastest,
    t('At slowest pace ', '按最慢用时 ') + slowest,
    used,
    rate !== null
      ? t('Estimated cost ', '预计费用 ') + cost + ' · ' + rate + ' ' + unit + t('/h', '/小时')
      : '',
    note,
  ]
    .filter(Boolean)
    .join('\n')
  return { basis, job, estimate, fastest, slowest, used, cost, note, text }
}
