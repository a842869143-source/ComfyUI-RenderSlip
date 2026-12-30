import { clean, isSample } from './records.ts'
import type { Slip } from './records.ts'

// Only compare observable fields. Equal cache counts say nothing about which nodes were reused.
// Keep one definition for both the repeat key and the explanations shown on a pair.
const conditions = [
  ['media', ['kind']],
  ['model', ['family']],
  ['task', ['task']],
  ['hardware', ['device', 'vram', 'ram']],
  ['size', ['width', 'height']],
  ['video', ['duration', 'frames', 'fps']],
  ['sampling', ['steps', 'samplers']],
  ['cache', ['cached']],
  ['evidence', ['origin', 'confirmed']],
] as const
const groupFields = conditions.flatMap<keyof Slip>(([, fields]) => fields)
type Exclusion = 'not-sampled' | 'multiple-files' | 'incomplete'
export type ComparisonReason = Exclusion | (typeof conditions)[number][0]

export interface ComparisonEvidence {
  /** Matching recorded conditions, not proof of an identical workflow. */
  comparable: boolean
  /** B minus A. Descriptive only if any condition differs. */
  deltaMs: number | null
  /** Percentage change in elapsed time relative to A. Negative means less time. */
  percent: number | null
  reasons: ComparisonReason[]
}
export interface RunGroup {
  /** Positions in the input array, kept in their original order. */
  indices: number[]
  count: number
  medianMs: number
  fastestMs: number
  slowestMs: number
}
export interface Analysis {
  total: number
  eligible: number
  excluded: number
  singles: number
  groups: RunGroup[]
}

type RequiredField = 'device' | 'hidden' | 'model' | 'size' | 'steps' | 'length' | 'input'
// Shared by the grouping decision and its per-receipt explanation. Reading a file
// clears estimated FPS and frame count. A measured duration is still usable.
export function missingFields(r: Slip) {
  const fields: RequiredField[] = []
  if (r.device === 'unknown') fields.push('device')
  if (r.device === 'hidden') fields.push('hidden')
  if (r.family === 'other') fields.push('model')
  if (!r.width || !r.height) fields.push('size')
  if (!r.steps) fields.push('steps')
  if (r.kind === 'video') {
    if (!r.duration) fields.push('length')
    if (r.task === 'other') fields.push('input')
  }
  return fields
}
function candidate(row: Slip): Slip | Exclusion {
  let r: Slip
  try {
    r = clean(row)
  } catch {
    return 'incomplete'
  }
  if (!isSample(r)) return 'not-sampled'
  if (r.files !== 1) return 'multiple-files'
  if (missingFields(r).length) return 'incomplete'
  return r
}

export function compareEvidence(first: Slip, second: Slip): ComparisonEvidence {
  const a = candidate(first)
  const b = candidate(second)
  const reasons: ComparisonReason[] = []
  if (typeof a === 'string' || typeof b === 'string') {
    if (typeof a === 'string') reasons.push(a)
    if (typeof b === 'string' && b !== a) reasons.push(b)
    return { comparable: false, deltaMs: null, percent: null, reasons }
  }
  for (const [reason, fields] of conditions) {
    if (fields.some((field) => a[field] !== b[field])) reasons.push(reason)
  }
  if (a.kind !== b.kind) return { comparable: false, deltaMs: null, percent: null, reasons }
  const deltaMs = b.ms - a.ms
  return { comparable: !reasons.length, deltaMs, percent: (100 * deltaMs) / a.ms, reasons }
}

export function analyze(rows: readonly Slip[]): Analysis {
  const buckets = new Map<string, { indices: number[]; times: number[] }>()
  const groups: RunGroup[] = []
  let eligible = 0
  let singles = 0
  rows.forEach((row, index) => {
    const r = candidate(row)
    if (typeof r === 'string') return
    eligible++
    const key = JSON.stringify(groupFields.map((field) => r[field]))
    const bucket = buckets.get(key)
    if (bucket) {
      bucket.indices.push(index)
      bucket.times.push(r.ms)
    } else buckets.set(key, { indices: [index], times: [r.ms] })
  })
  for (const { indices, times } of buckets.values()) {
    const count = times.length
    if (count < 2) {
      singles++
      continue
    }
    // Never silently discard the first run or an outlier. Sort only our private copy.
    times.sort((a, b) => a - b)
    const middle = Math.floor(count / 2)
    groups.push({
      indices,
      count,
      medianMs: count % 2 ? times[middle] : (times[middle - 1] + times[middle]) / 2,
      fastestMs: times[0],
      slowestMs: times[count - 1],
    })
  }
  return { total: rows.length, eligible, excluded: rows.length - eligible, singles, groups }
}
