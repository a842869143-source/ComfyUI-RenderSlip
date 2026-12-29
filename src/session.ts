import { Collector } from './collector.ts'
import type { ComfyAPI } from './collector.ts'
import { clean, pack, unpack } from './records.ts'
import type { Slip, Lang } from './records.ts'

export type Entry = { key: number; slip: Slip }
const storageKey = 'renderslip.session.v1'
export const keep = 30
type StorageArea = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
export class Session {
  rows: Entry[] = []
  lang: Lang
  paused = false
  count = 0
  memoryOnly = false
  hide = false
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
      (r, n) => {
        this.rows = [{ key: n, slip: clean(r) }, ...this.rows]
          .sort((a, b) => b.key - a.key)
          .slice(0, keep)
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
        for (const wire of p.rows.slice(0, keep)) {
          const slip = unpack(wire)
          if (slip) this.rows.push({ key: --this.serial, slip })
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
  clear() {
    this.rows = []
    this.collector.reset()
    this.notify(true)
  }
  remove(key: number) {
    this.rows = this.rows.filter((r) => r.key !== key)
    this.notify(true)
  }
  update(key: number, slip: Slip) {
    this.rows = this.rows.map((x) => (x.key === key ? { key, slip: clean(slip) } : x))
    this.notify(true)
  }
  dispose() {
    this.listeners.clear()
    this.collector.stop()
  }
}
