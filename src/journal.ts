import type { Lang, Slip } from './records.ts'
import {
  gpuLabel,
  isFailed,
  isSample,
  mediaLabel,
  modelLabel,
  pack,
  redact,
  result,
  unpack,
} from './records.ts'
import { inputLabel, setting } from './format.ts'
import type { Entry } from './session.ts'

export const limit = 30
export const journalLimit = 12000
export type Filter =
  'all' | 'sampled' | 'checked' | 'video' | 'image' | 'exported' | 'cached' | 'review' | 'stopped'
export type Sort = 'recent' | 'oldest' | 'fastest'
export type Query = { text: string; filter: Filter; sort: Sort }
export const emptyQuery: Query = { text: '', filter: 'all', sort: 'recent' }

function matches(row: Slip, filter: Filter) {
  switch (filter) {
    case 'all':
      return true
    case 'checked':
      return row.confirmed && isSample(row)
    case 'stopped':
      return isFailed(row)
    case 'video':
    case 'image':
      return row.kind === filter
    default:
      return row.status === filter
  }
}
function terms(r: Slip, l: Lang) {
  return [
    modelLabel(r, l),
    gpuLabel(r, l),
    inputLabel(r, l),
    setting(r, l),
    result(r, l),
    mediaLabel(r, l),
  ]
}
function normalize(value: string) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/(\d)\s*[x×*]\s*(?=\d)/g, '$1x')
    .replace(/\s+/g, ' ')
    .trim()
}

// The search string lives in the component only. No workflow content is indexed.
export function filterRows(rows: readonly Entry[], query: Query): Entry[] {
  const tokens = normalize(query.text).split(' ').filter(Boolean)
  const matched = rows.filter(({ slip: r }) => {
    if (!matches(r, query.filter)) return false
    if (!tokens.length) return true
    const fields = [
      r.status,
      r.family,
      r.task,
      r.device,
      r.kind,
      ...terms(r, 'en'),
      ...terms(r, 'zh'),
    ]
    const text = fields
      .map((field) => {
        const word = normalize(field)
        return word + ' ' + word.replaceAll(' ', '')
      })
      .join(' ')
    return tokens.every((key) => text.includes(key))
  })
  if (query.sort === 'oldest') return matched.reverse()
  if (query.sort === 'fastest') {
    // Processing and stopped jobs have different timing semantics. Never rank them with sampling.
    const value = (e: Entry) => (isSample(e.slip) ? e.slip.ms : Infinity)
    return matched.sort((a, b) => value(a) - value(b))
  }
  return matched
}
export function alignedWindow(rows: readonly Entry[], query: Query) {
  // Exports and repeat plots follow capture order, independent of how the list was sorted.
  return filterRows(rows, { ...query, sort: 'recent' })
}

const schema = 'renderslip-session/v1'
// The exported session contains fixed-field wires, newest first. No local keys,
// filenames, configuration, free text or clipboard content can be restored.
export function writeJournal(rows: readonly Slip[], hide: boolean) {
  if (!rows.length || rows.length > limit) throw Error('Invalid session size')
  return JSON.stringify({ schema, runs: rows.map((r) => pack(redact(r, hide))) }, null, 2)
}
export function readJournal(text: string): Slip[] | null {
  if (!text || text.length > journalLimit) return null
  try {
    const doc = JSON.parse(text)
    if (
      doc?.schema !== schema ||
      Object.keys(doc).length !== 2 ||
      !Array.isArray(doc.runs) ||
      doc.runs.length === 0 ||
      doc.runs.length > limit
    )
      return null
    const runs: Slip[] = []
    for (const wire of doc.runs) {
      const row = unpack(wire)
      if (!row) return null
      runs.push(row)
    }
    return runs
  } catch {
    return null
  }
}

export function entries(rows: readonly Slip[]): Entry[] {
  return rows.map((slip, i) => ({ slip, key: rows.length - i }))
}
export function firstAndLast(rows: readonly Entry[], indices: readonly number[]) {
  if (indices.length < 2) return null
  const a = rows[indices[indices.length - 1]],
    b = rows[indices[0]]
  if (!a || !b || a.key === b.key || !isSample(a.slip) || !isSample(b.slip)) return null
  return [a, b] as const
}
