import { limit } from './journal.ts'
import { Collector } from './collector.ts'
import type { ComfyAPI } from './collector.ts'
import type { Timing } from './profile.ts'
import { clean, isTimed, pack, unpack } from './records.ts'
import type { Slip, Lang } from './records.ts'

export type Entry = { key: number; slip: Slip }
const storageKey = 'renderslip.session.v1'
export const keep = limit
type StorageArea = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
export class Session {
  rows: Entry[] = []
  lang: Lang
  paused = false
  count = 0
  memoryOnly = false
  hide = false
  baseline: number | null = null
  get live() {
    return this.collector.live
  }
  // Observation detail lives only until refresh. Keeping it separate from Entry
  // prevents session storage, file exports and share links from carrying it.
  private timings = new Map<number, Timing>()
  profile(key: number) {
    return this.timings.get(key) ?? null
  }
  private collector: Collector
  private storage?: StorageArea
  private listeners = new Set<() => void>()
  private serial = 0
  constructor(api: ComfyAPI, locale: string, storage?: StorageArea) {
    this.lang = locale.toLowerCase().startsWith('zh') ? 'zh' : 'en'
    this.storage = storage
    this.memoryOnly = !storage
    this.restore()
    this.collector = new Collector(
      api,
      (r, n, timing) => {
        const next = [{ key: n, slip: clean(r) }, ...this.rows].sort((a, b) => b.key - a.key)
        // An explicit baseline uses one slot. Never replace it with a later result.
        if (timing) this.timings.set(n, timing)
        if (next.length > keep) {
          const [dropped] = next.splice(next.at(-1)?.key === this.baseline ? keep - 1 : keep, 1)
          this.timings.delete(dropped.key)
        }
        this.rows = next
        this.notify(true)
      },
      (n) => {
        this.count = n
        this.notify()
      },
    )
    if (!this.paused) this.collector.start()
  }
  private restore() {
    try {
      const raw = this.storage?.getItem(storageKey)
      if (!raw || raw.length > 12000) return
      const p = JSON.parse(raw)
      if (p?.lang === 'zh' || p?.lang === 'en') this.lang = p.lang
      this.paused = p?.paused === true
      this.hide = p?.hide === true
      if (Array.isArray(p?.rows))
        for (const [index, wire] of p.rows.slice(0, keep).entries()) {
          const slip = unpack(wire)
          if (!slip) continue
          const key = --this.serial
          this.rows.push({ key, slip })
          if (p.baseline === index && isTimed(slip)) this.baseline = key
        }
    } catch {
      this.memoryOnly = true
    }
  }
  private notify(save = false) {
    if (save && this.storage) {
      try {
        this.storage.setItem(
          storageKey,
          JSON.stringify({
            lang: this.lang,
            paused: this.paused,
            hide: this.hide,
            baseline: this.rows.findIndex((r) => r.key === this.baseline),
            rows: this.rows.map((x) => pack(x.slip)),
          }),
        )
        this.memoryOnly = false
      } catch {
        this.memoryOnly = true
        try {
          this.storage.removeItem(storageKey)
        } catch {
          /* storage policy */
        }
      }
    }
    for (const listener of this.listeners) listener()
  }
  subscribe(fn: () => void) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }
  pause() {
    this.paused = !this.paused
    if (this.paused) this.collector.stop()
    else this.collector.start()
    this.notify(true)
  }
  toggleLanguage() {
    this.lang = this.lang === 'zh' ? 'en' : 'zh'
    this.notify(true)
  }
  setHidden(hide: boolean) {
    this.hide = hide
    this.notify(true)
  }
  pin(key: number | null) {
    if (key !== null && !this.rows.some((e) => e.key === key && isTimed(e.slip))) return
    this.baseline = key
    this.notify(true)
  }
  clear() {
    this.baseline = null
    this.rows = []
    this.timings.clear()
    this.collector.reset()
    this.notify(true)
  }
  remove(key: number) {
    this.timings.delete(key)
    if (this.baseline === key) this.baseline = null
    this.rows = this.rows.filter((r) => r.key !== key)
    this.notify(true)
  }
  update(key: number, slip: Slip) {
    const row = clean(slip)
    if (key === this.baseline && !isTimed(row)) this.baseline = null
    this.rows = this.rows.map((x) => (x.key === key ? { key, slip: row } : x))
    this.notify(true)
  }
  dispose() {
    this.listeners.clear()
    this.timings.clear()
    this.collector.stop()
  }
}
