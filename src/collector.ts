import { capture, idOK, isObject, isOOM, machine, missing, terminal } from './capture.ts'
import type { Signal } from './capture.ts'
import type { Slip } from './records.ts'
import { ProgressTrace, timingFor } from './profile.ts'
import type { Timing } from './profile.ts'

export interface ComfyAPI {
  readonly clientId?: string
  addEventListener(name: string, cb: (e: CustomEvent) => void): void
  removeEventListener(name: string, cb: (e: CustomEvent) => void): void
  fetchApi(path: string, opts: RequestInit): Promise<Response>
}
export type LiveProgress = Readonly<{
  phase: 'running' | 'finalizing'
  elapsedMs: number
  step: number
  total: number
}>
type Job = {
  signal: Signal
  seq: number
  client?: string
  started: number
  trace: ProgressTrace
  progress: { step: number; total: number; node?: string } | null
}
type Pending = { controller: AbortController; elapsedMs: number }
const events = [
  'execution_start',
  'execution_cached',
  'executing',
  'progress',
  'progress_state',
  ...terminal,
]
const elapsed = (job: Job) => Math.max(0, Math.floor(performance.now() - job.started))
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const timestamp = (x: unknown) => (typeof x === 'number' && Number.isSafeInteger(x) && x > 0 ? x : 0)
const limit = 8 * 1024 * 1024
async function boundedJSON(resp: Response) {
  if (!resp.ok || !resp.body || Number(resp.headers.get('content-length')) > limit) {
    await resp.body?.cancel()
    return null
  }
  const reader = resp.body.getReader()
  const decoder = new TextDecoder()
  let n = 0,
    s = ''
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      n += value.byteLength
      if (n > limit) {
        await reader.cancel()
        return null
      }
      s += decoder.decode(value, { stream: true })
    }
    return JSON.parse(s + decoder.decode()) as unknown
  } finally {
    reader.releaseLock()
  }
}
// No modification of the graph or queue. Each popup-free listener operates on one tab.
export class Collector {
  private active = new Map<string, Job>()
  private finishing = new Map<string, Pending>()
  private done = new Set<string>()
  private listening = false
  private seq = 0
  private api: ComfyAPI
  private add: (receipt: Slip, seq: number, timing?: Timing | null) => void
  private onCount: (n: number) => void
  private retry: number[]
  constructor(
    api: ComfyAPI,
    add: (r: Slip, seq: number, timing?: Timing | null) => void,
    onCount: (n: number) => void,
    retry = [0, 120, 280, 600, 1200, 2400],
  ) {
    this.api = api
    this.add = add
    this.onCount = onCount
    this.retry = retry
  }
  // The panel can read this on demand. No interval or storage writes run in the
  // collector, and the local clock is never used to construct a receipt.
  get live(): LiveProgress | null {
    const job = Array.from(this.active.values()).at(-1)
    if (job)
      return {
        phase: 'running',
        elapsedMs: elapsed(job),
        step: job.progress?.step ?? 0,
        total: job.progress?.total ?? 0,
      }
    const last = Array.from(this.finishing.values()).at(-1)
    return last ? { phase: 'finalizing', elapsedMs: last.elapsedMs, step: 0, total: 0 } : null
  }
  private count() {
    this.onCount(this.active.size + this.finishing.size)
  }
  start() {
    if (this.listening) return
    this.listening = true
    for (const type of events) this.api.addEventListener(type, this.event)
    this.api.addEventListener('reconnecting', this.disconnect)
  }
  private disconnect = () => {
    this.active.clear()
    this.count()
  }
  reset() {
    for (const { controller } of this.finishing.values()) controller.abort()
    this.finishing.clear()
    this.active.clear()
    this.done.clear()
    this.count()
  }
  stop() {
    if (!this.listening) return
    this.listening = false
    for (const type of events) this.api.removeEventListener(type, this.event)
    this.api.removeEventListener('reconnecting', this.disconnect)
    this.reset()
  }
  private event = (e: CustomEvent) => {
    const d: unknown = e.detail
    if (!this.listening) return
    // ComfyApi flattens 'executing' to a display node id. Without a prompt id
    // it is only useful for clearing a stale step when one job is running.
    if (e.type === 'executing' && !isObject(d)) {
      if (this.active.size === 1) this.active.values().next().value!.progress = null
      return
    }
    if (!isObject(d) || !idOK(d.prompt_id)) return
    const id = d.prompt_id
    if (this.done.has(id) || this.finishing.has(id)) return
    if (e.type === 'execution_start') {
      if (this.active.has(id) || this.active.size >= 64) return
      this.active.set(id, {
        signal: { id, start: timestamp(d.timestamp), end: 0, event: '', oom: false, cached: [] },
        seq: ++this.seq,
        client: this.api.clientId,
        started: performance.now(),
        trace: new ProgressTrace(),
        progress: null,
      })
      this.count()
      return
    }
    const job = this.active.get(id)
    // Includes broadcast interruptions and jobs started before this tab connected.
    if (!job) return
    if (e.type === 'progress') {
      const { value, max, node } = d
      job.progress =
        typeof value === 'number' &&
        Number.isFinite(value) &&
        value >= 0 &&
        typeof max === 'number' &&
        Number.isFinite(max) &&
        max > 0 &&
        value <= max
          ? {
              step: value,
              total: max,
              node: typeof node === 'string' && node.length <= 256 ? node : undefined,
            }
          : null
      return
    }
    if (e.type === 'executing') {
      job.progress = null
      return
    }
    if (e.type === 'progress_state') {
      job.trace.observe(d.nodes, id, elapsed(job))
      // A state snapshot can invalidate an old bar. It cannot supply a new
      // ratio, since it also contains completed and unrelated nodes.
      const node = job.progress?.node
      if (node && isObject(d.nodes)) {
        const current = Object.hasOwn(d.nodes, node) ? d.nodes[node] : null
        if (!isObject(current) || current.state !== 'running') job.progress = null
      }
      return
    }
    if (e.type === 'execution_cached') {
      if (Array.isArray(d.nodes)) job.signal.cached = d.nodes.slice(0, 50000).filter(idOK)
      return
    }
    if (!terminal.includes(e.type)) return
    // ComfyUI can warn about an individually blocked node using execution_error
    // without ending the run. A real terminal event comes from add_message().
    if (
      e.type === 'execution_error' &&
      d.exception_type === 'ExecutionBlocked' &&
      d.timestamp == null
    )
      return
    this.active.delete(id)
    job.signal.end = timestamp(d.timestamp)
    job.signal.event = e.type
    job.signal.oom = e.type === 'execution_error' && isOOM(d)
    this.done.add(id)
    if (this.done.size > 256) this.done.delete(this.done.values().next().value!)
    if (this.finishing.size >= 32) {
      this.add(missing(job.signal, machine(null)), job.seq)
      this.count()
      return
    }
    const controller = new AbortController()
    const elapsedMs = elapsed(job)
    this.finishing.set(id, { controller, elapsedMs })
    this.count()
    void this.finish(job, controller, elapsedMs).finally(() => {
      if (this.finishing.get(id)?.controller === controller) {
        this.finishing.delete(id)
        this.count()
      }
    })
  }
  private async read(path: string, signal: AbortSignal) {
    if (signal.aborted) return null
    const timeout = new AbortController()
    const abort = () => timeout.abort()
    signal.addEventListener('abort', abort, { once: true })
    const timer = setTimeout(abort, 4500)
    try {
      const response = await this.api.fetchApi(path, {
        method: 'GET',
        signal: timeout.signal,
        cache: 'no-store',
        redirect: 'error',
      })
      return await boundedJSON(response)
    } catch {
      return null
    } finally {
      clearTimeout(timer)
      signal.removeEventListener('abort', abort)
    }
  }
  private async finish(job: Job, controller: AbortController, elapsedMs: number) {
    const { signal: s, seq, client } = job
    const abort = controller.signal
    const device = this.read('/system_stats', abort).then(machine)
    let receipt: Slip | null = null
    let timing: Timing | null = null
    try {
      // The server emits its terminal websocket event before committing /history.
      for (const delay of this.retry) {
        if (abort.aborted) return
        if (delay) await wait(delay)
        if (abort.aborted) return
        const data = await this.read('/history/' + encodeURIComponent(s.id), abort)
        if (abort.aborted) return
        if (!isObject(data)) break
        if (!Object.hasOwn(data, s.id)) continue
        const item = data[s.id]
        const params = isObject(item) && Array.isArray(item.prompt) ? item.prompt[3] : null
        if (
          client &&
          isObject(params) &&
          typeof params.client_id === 'string' &&
          params.client_id !== client
        )
          return
        receipt = capture(data, s, await device, client)
        if (receipt && !abort.aborted) timing = timingFor(item, s, receipt, job.trace, elapsedMs)
        break
      }
    } catch {
      /* A new or unsupported history format must not break ComfyUI. */
    }
    const safe = receipt ?? missing(s, await device)
    if (!abort.aborted) this.add(safe, seq, timing)
  }
}
