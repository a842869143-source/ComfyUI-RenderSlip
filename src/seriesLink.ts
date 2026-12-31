import { analyze } from './analysis.ts'
import { limit, readJournal } from './journal.ts'
import { bounds, clean, pack, site, unpack } from './records.ts'
import type { Slip, Lang } from './records.ts'

// A single measured group. Like the session format, the first record is newest.
// The rest carry only times. Never silently collapse a field on a future wire.
export function groupHash(rows: readonly Slip[]): string | null {
  if (rows.length < 2 || rows.length > limit) return null
  try {
    const list = rows.map(clean)
    const [head, ...rest] = list
    const wire = pack(head)
    if (analyze(list).groups[0]?.count !== list.length) return null
    if (!rest.every((row) => pack({ ...row, ms: head.ms }) === wire)) return null
    return '#g1=' + wire + '!' + rest.map((r) => r.ms).join('!')
  } catch {
    return null
  }
}
export function groupURL(rows: readonly Slip[], lang: Lang) {
  const hash = groupHash(rows)
  return hash ? site + '?lang=' + lang + hash : null
}
export function decodeGroup(hash: string): Slip[] | null {
  if (!hash.startsWith('#g1=') || hash.length > 520) return null
  const [first, ...values] = hash.slice(4).split('!')
  const head = unpack(first)
  if (!head || !values.length || values.length >= limit) return null
  if (values.some((n) => !/^[1-9][0-9]{0,8}$/.test(n) || Number(n) > bounds.ms)) return null
  const rows = [head, ...values.map((ms) => ({ ...head, ms: Number(ms) }))]
  return groupHash(rows) === hash ? rows : null
}
export function readGroupLink(input: string): Slip[] | null {
  if (input.length > 660) return null
  const raw = input.trim()
  if (raw.startsWith('#g1=')) return decodeGroup(raw)
  for (const prefix of [site, site + '?lang=en', site + '?lang=zh']) {
    if (raw.startsWith(prefix + '#g1=')) return decodeGroup(raw.slice(prefix.length))
  }
  return null
}

export function readSeriesFile(raw: string) {
  return raw.trimStart().startsWith('{') ? readJournal(raw) : readGroupLink(raw)
}

export function canGroup(rows: readonly Slip[]) {
  return analyze(rows).groups.length > 0
}
