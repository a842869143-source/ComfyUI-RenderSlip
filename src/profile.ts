import { isObject } from './capture.ts'
import type { Signal } from './capture.ts'
import { bounds, isFailed, isTimed } from './records.ts'
import type { Slip } from './records.ts'

type Stage = 'load' | 'prepare' | 'sample' | 'decode' | 'output' | 'other' | 'overlap' | 'gap'
export type Interval = Readonly<{ stage: Stage; ms: number }>
export type Timing = Readonly<{
  serverMs: number
  queuedMs: number | null
  beforeCacheMs: number | null
  intervals: readonly Interval[]
  unavailable: 'lag' | 'limit' | 'missing' | null
}>

// The browser only gets running-state snapshots, with no node-level timestamps.
// Keep one occupied interval at a time so a parallel branch is never counted twice.
// Raw node identifiers live only while correlating a single job with its history.
type Active = string | null | false // null = no running node, false = overlapping nodes
type Window = { at: number; node: Active }
const maxChanges = 1024

function running(nodes: unknown, prompt: string): Active {
  if (!isObject(nodes)) return null
  let found: string | null = null,
    n = 0
  for (const id in nodes) {
    if (!Object.hasOwn(nodes, id)) continue
    if (++n > 4096) return null
    const state = nodes[id]
    if (!isObject(state)) return null
    if (state.state === 'finished' || state.state === 'pending') continue
    if (
      state.state !== 'running' ||
      !id ||
      id.length > 256 ||
      (state.prompt_id != null && state.prompt_id !== prompt) ||
      (state.node_id != null &&
        state.node_id !== id &&
        !(Number.isSafeInteger(state.node_id) && String(state.node_id) === id))
    )
      return null
    if (found !== null) return false
    found = id
  }
  return found
}

// No arbitrary class names, display titles, inputs or filenames leave this function.
function stageFor(active: Active, graph: unknown, cached: Set<string>): Stage {
  if (active === false) return 'overlap'
  if (active === null || cached.has(active)) return 'gap'
  if (!isObject(graph) || !Object.hasOwn(graph, active)) return 'other'
  const node = graph[active]
  const name = isObject(node) ? node.class_type : null
  if (typeof name !== 'string' || name.length > 128) return 'other'
  if (
    /^(?:KSampler(?:Advanced)?|SamplerCustom(?:Advanced)?|WanVideoSampler(?:FromSettings|v2)?|FluxSampler|H3Sampler)$/i.test(
      name,
    )
  )
    return 'sample'
  if (
    /^(?:CheckpointLoader(?:Simple)?|UNETLoader|CLIPLoader|DualCLIPLoader|TripleCLIPLoader|VAELoader|LoraLoader(?:ModelOnly)?|ControlNetLoader|WanVideoModelLoader|DiffusionModelLoader|LoadImage|LoadVideo|VHS_LoadVideo)$/i.test(
      name,
    )
  )
    return 'load'
  if (
    /^(?:CLIPTextEncode(?:SDXL)?|WanImageToVideo|WanVideoImageToVideoEncode|VAEEncode(?:Tiled|ForInpaint)?|EmptyLatentImage|EmptyImage|LTXVImgToVideo)$/i.test(
      name,
    )
  )
    return 'prepare'
  if (
    /^(?:VAEDecode(?:Tiled)?|WanVideoDecode|LTXVVAEDecode|ImageScale(?:By)?|ImageUpscaleWithModel)$/i.test(
      name,
    )
  )
    return 'decode'
  if (
    /^(?:SaveImage|SaveVideo|SaveAnimatedWEBP|SaveAnimatedPNG|SaveWEBM|CreateVideo|VHS_VideoCombine|VideoCombine|PreviewImage)$/i.test(
      name,
    )
  )
    return 'output'
  return 'other'
}

export class ProgressTrace {
  private changes: Window[] = []
  private full = false

  observe(nodes: unknown, prompt: string, elapsed: number) {
    if (this.full) return
    const node = running(nodes, prompt)
    const last = this.changes.at(-1)
    if (node === (last?.node ?? null)) return
    if (!Number.isSafeInteger(elapsed) || elapsed < (last?.at ?? 0) || elapsed > bounds.ms) return
    if (last?.at === elapsed) {
      last.node = node
      return
    }
    if (this.changes.length >= maxChanges) {
      // Never present a truncated prefix as a profile of the whole run.
      this.full = true
      this.changes = []
      return
    }
    this.changes.push({ at: elapsed, node })
  }

  finish(
    elapsed: number,
    serverMs: number,
    graph: unknown,
    cached: Set<string>,
  ): Pick<Timing, 'intervals' | 'unavailable'> {
    if (this.full) return { intervals: [], unavailable: 'limit' }
    if (!this.changes.length) return { intervals: [], unavailable: 'missing' }
    // Discard traces if the browser observed a burst or suffered a long stall.
    // This is a local display guard, never a correction to server time.
    if (
      !Number.isSafeInteger(elapsed) ||
      elapsed < (this.changes.at(-1)?.at ?? 0) ||
      elapsed > bounds.ms ||
      Math.abs(serverMs - elapsed) > Math.max(250, serverMs * 0.15)
    )
      return { intervals: [], unavailable: 'lag' }

    const intervals: Interval[] = []
    let from = 0,
      stage: Stage = 'gap'
    const close = (to: number) => {
      const ms = to - from
      if (!ms) return
      const previous = intervals.at(-1)
      if (previous?.stage === stage) intervals[intervals.length - 1] = { stage, ms: previous.ms + ms }
      else intervals.push({ stage, ms })
      from = to
    }
    for (const entry of this.changes) {
      close(entry.at)
      stage = stageFor(entry.node, graph, cached)
    }
    close(elapsed)
    if (!intervals.some((i) => i.stage !== 'gap')) return { intervals: [], unavailable: 'missing' }
    return { intervals, unavailable: null }
  }
}

// Called only for a validated receipt from the corresponding history entry.
// History timestamps are wall-clock milliseconds. Keep them separate from
// performance.now() intervals, including the wait before execution_start.
export function timingFor(
  item: unknown,
  signal: Signal,
  slip: Slip,
  trace: ProgressTrace,
  elapsed: number,
): Timing | null {
  if (
    !isObject(item) ||
    !Array.isArray(item.prompt) ||
    item.prompt[1] !== signal.id ||
    (!isTimed(slip) && !isFailed(slip)) ||
    !slip.ms
  )
    return null
  const messages: unknown[] =
    isObject(item.status) && Array.isArray(item.status.messages) ? item.status.messages : []
  const timeline = messages.filter(
    (m): m is [string, Record<string, unknown>] =>
      Array.isArray(m) &&
      isObject(m[1]) &&
      m[1].prompt_id === signal.id &&
      (m[0] === 'execution_start' || m[0] === 'execution_cached' || m[0] === signal.event),
  )
  const start = timeline.find(([event]) => event === 'execution_start')?.[1].timestamp
  const end = timeline.find(([event]) => event === signal.event)?.[1].timestamp
  if (
    typeof start !== 'number' ||
    typeof end !== 'number' ||
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start <= 0 ||
    end - start !== slip.ms
  )
    return null
  const queued = item.prompt[3]?.create_time
  const queuedMs =
    Number.isSafeInteger(queued) && queued > 0 && queued <= start && start - queued <= bounds.ms
      ? start - queued
      : null
  // A failure can occur without a cache report. Only use one ordered marker.
  const cache = timeline.length === 3 && timeline[1][0] === 'execution_cached' ? timeline[1][1] : null
  const ids = cache?.nodes
  const validCache =
    Array.isArray(ids) &&
    ids.length <= bounds.cached &&
    ids.every((id: unknown) => (typeof id === 'string' && id.length > 0) || Number.isSafeInteger(id))
  const stamp = cache?.timestamp
  const beforeCacheMs =
    validCache &&
    typeof stamp === 'number' &&
    Number.isSafeInteger(stamp) &&
    stamp >= start &&
    stamp <= end
      ? stamp - start
      : null
  const cached = validCache ? new Set<string>(ids.map(String)) : new Set(signal.cached)
  const observed = trace.finish(elapsed, slip.ms, item.prompt[2], cached)
  if (queuedMs === null && !beforeCacheMs && observed.unavailable === 'missing') return null
  return { serverMs: slip.ms, queuedMs, beforeCacheMs, ...observed }
}

export function totals(intervals: readonly Interval[]): Interval[] {
  const sums = new Map<Stage, number>()
  for (const { stage, ms } of intervals) sums.set(stage, (sums.get(stage) ?? 0) + ms)
  return Array.from(sums, ([stage, ms]) => ({ stage, ms })).sort((a, b) => b.ms - a.ms)
}
