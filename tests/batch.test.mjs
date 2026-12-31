import { test } from 'node:test'
import assert from 'node:assert/strict'
import { batchGroup, projectBatch, hourlyRate, describeBatch, span } from '../src/batch.ts'
import { demoA } from '../src/format.ts'

const rows = (...times) => times.map((ms) => ({ ...demoA, ms }))
const source = batchGroup(rows(50_000, 10_000, 15_000))

test('batch planning requires a single complete repeat group', () => {
  assert.equal(source.count, 3)
  assert.equal(source.medianMs, 15_000)
  for (const slips of [
    [],
    [demoA],
    [demoA, demoA, { ...demoA, status: 'failed' }],
    [demoA, demoA, { ...demoA, files: 2 }],
    [demoA, demoA, { ...demoA, device: 'hidden' }],
    [demoA, demoA, { ...demoA, cached: demoA.cached + 1 }],
    [demoA, demoA, ...rows(4, 5).map((x) => ({ ...x, steps: 9 }))],
  ])
    assert.equal(batchGroup(slips), null)
})

test('count estimates multiply the original fastest, median and slowest times without rounding', () => {
  const basis = batchGroup(rows(1, 3, 91, 4))
  const estimate = projectBatch(basis, 'runs', '3')
  assert.equal(estimate.median.ms, 10.5)
  assert.equal(estimate.fastest.ms, 3)
  assert.equal(estimate.slowest.ms, 273)
  assert.equal(estimate.median.runs, 3)
  assert.equal(estimate.budgetMs, null)
  assert.equal(span(10.5, 'en'), '0.0105 s')
})

test('time budgets use whole runs, exact boundaries, and zero below the first run', () => {
  const plan = projectBatch(source, 'minutes', '1')
  assert.deepEqual(plan.median, { runs: 4, ms: 60_000 })
  assert.deepEqual(plan.fastest, { runs: 6, ms: 60_000 })
  assert.deepEqual(plan.slowest, { runs: 1, ms: 50_000 })
  const small = projectBatch(source, 'minutes', '.2')
  assert.deepEqual(small.median, { runs: 0, ms: 0 })
  assert.equal(small.fastest.runs, 1)
  assert.equal(small.slowest.runs, 0)
  assert.equal(small.budgetMs, 12_000)
  const boundary = projectBatch(batchGroup(rows(27, 30)), 'minutes', '0.019')
  assert.deepEqual(boundary.median, { runs: 40, ms: 1140 })
  const whole = projectBatch(batchGroup(rows(60060, 60060)), 'minutes', '1.001')
  assert.equal(whole.median.runs, 1)
})

test('reject incomplete or implausibly large fields and distinguish free from unspecified', () => {
  for (const mode of ['runs', 'minutes']) {
    for (const bad of ['', ' ', '0', '-1', '1e3', '3/4', '10 tasks', 'Infinity', '9999999999999']) {
      assert.equal(projectBatch(source, mode, bad), null)
    }
  }
  assert.equal(projectBatch(source, 'runs', '1.1'), null)
  assert.equal(projectBatch(source, 'minutes', '0.0001'), null)
  assert.equal(projectBatch(source, 'runs', '１２').median.runs, 12)
  for (const bad of ['2 USD', '1e3', '.', '0.12345', '-4', '5000000000', '100,000']) {
    assert.equal(hourlyRate(bad), undefined)
  }
  assert.equal(hourlyRate(''), null)
  assert.equal(hourlyRate('0'), 0)
  assert.equal(hourlyRate(' 12.0123 '), 12.0123)
})

test('copy keeps the basis and estimate explicit and quotes only the planned execution time', () => {
  const budget = projectBatch(source, 'minutes', '1.1')
  const summary = describeBatch(budget, 'en', 60, 'USD', true)
  assert.equal(summary.cost, 'USD 1.00')
  assert.match(summary.text, /Sample data/)
  assert.match(summary.text, /4 runs/)
  assert.match(summary.text, /6 runs/)
  assert.match(summary.text, /1 run\b/)
  assert.match(summary.text, /60 USD\/h/)
  assert.doesNotMatch(summary.text, /https?:|RTX|\.json|GPU|device|prompt|CNY/i)
  const cn = describeBatch(budget, 'zh', null, 'CNY', false)
  assert.equal(cn.cost, '')
  assert.doesNotMatch(cn.text, /CNY|USD|费率|示例/)
  assert.match(cn.text, /4 次/)
  assert.match(cn.text, /不含排队/)
  const low = projectBatch(batchGroup(rows(20, 50)), 'runs', '1')
  assert.equal(describeBatch(low, 'en', 1, 'USD', false).cost, '< USD 0.01')
  assert.equal(describeBatch(low, 'zh', 0, 'CNY', false).cost, 'CNY 0.00')
})

test('a half-cent quote rounds once, after all jobs, even at fractional hourly rates', () => {
  const plan = projectBatch(batchGroup(rows(60_000, 60_000)), 'runs', '3')
  assert.equal(describeBatch(plan, 'zh', 0.7, 'CNY', false).cost, 'CNY 0.04')
  assert.equal(describeBatch(plan, 'en', 2.3, 'USD', false).cost, 'USD 0.12')
  const upper = projectBatch(batchGroup(rows(604_800_000, 604_800_000)), 'runs', '1000000')
  assert.equal(describeBatch(upper, 'en', 100000, 'USD', false).cost, 'USD 16,800,000,000,000.00')
})

test('display supports compact day, minute and subsecond spans', () => {
  assert.equal(span(0, 'zh'), '0 秒')
  assert.equal(span(1, 'en'), '0.001 s')
  assert.equal(span(90_000, 'en'), '1m 30s')
  assert.equal(span(3_600_000, 'zh'), '1 小时')
  assert.equal(span(90_120_000, 'en'), '1d 1h 2m')
})
