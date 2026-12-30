import { blank, bounds, num, hardware, clean } from './records.ts'
import type { Slip, Family, Kind, Status, Task } from './records.ts'
type Dict = Record<string, unknown>
export const isObject = (v: unknown): v is Dict => !!v && typeof v === 'object' && !Array.isArray(v)
const object = (v: unknown): Dict => (isObject(v) ? v : {})
const list = (v: unknown) => (Array.isArray(v) ? v : [])
const str = (v: unknown) => (typeof v === 'string' ? v.slice(0, 350) : '')
type Device = Pick<Slip, 'device' | 'vram' | 'ram'>
const gib = (n: unknown) => (typeof n === 'number' ? num(Math.round(n / 1073741824), 4096) : 0)
export function machine(raw: unknown): Device {
  const info = object(raw)
  const d = object(list(info.devices)[0]),
    kind = str(d.type)
  const ram = gib(object(info.system).ram_total)
  if (kind === 'cpu' || kind === 'mps')
    return { device: kind === 'cpu' ? 'cpu' : 'apple', vram: 0, ram }
  const vram = gib(d.vram_total)
  const name = str(d.name)
    .replace(/^(?:cuda|hip|xpu):\d+\s+/i, '')
    .replace(/\s+:\s+.*$/, '')
    .replace(/^(?:NVIDIA\s+)?(?:GeForce\s+)?/i, '')
    .replace(/\s+GPU$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
  const norm = (v: string) => v.toLowerCase().replace(/[™®]|\(r\)|\(tm\)|[\s-]/gi, '')
  // RX cards use the short RX label. The integrated 8060S retains "Radeon"
  // and some drivers append "Graphics". Never match a model substring.
  const label = norm(name)
    .replace(/^amdradeon(?=rx)/, '')
    .replace(/^(?:amd)?radeon8060s(?:graphics)?$/, 'radeon8060s')
  const hits = Object.keys(hardware).filter(
    (id) =>
      !['hidden', 'unknown', 'apple', 'cpu', 'cuda', 'intel', 'amd'].includes(id) &&
      norm(hardware[id]) === label,
  )
  let device =
    hits.length === 1
      ? hits[0]
      : hits.find(
          (k) =>
            (
              ({
                '3080': 10,
                '3080-12': 12,
                '4060ti': 8,
                '4060ti16': 16,
                '5060ti': 16,
                '5060ti8': 8,
              }) as Record<string, number>
            )[k] === vram,
        )
  if (!device)
    device =
      /radeon|amd/i.test(str(d.name)) || kind === 'hip'
        ? 'amd'
        : /intel/i.test(name) || kind === 'xpu'
          ? 'intel'
          : kind === 'cuda'
            ? 'cuda'
            : 'unknown'
  return { device, vram, ram }
}
export const idOK = (id: unknown): id is string =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id)
export interface Signal {
  id: string
  start: number
  end: number
  event: string
  oom: boolean
  cached: string[]
}
export const terminal = ['execution_success', 'execution_interrupted', 'execution_error']
export function isOOM(data: Dict) {
  return /(^|\.)(?:OutOfMemoryError|CUDAOutOfMemoryError|OOMError)$/.test(str(data.exception_type))
}
function clock(a: unknown, b: unknown) {
  return typeof a === 'number' &&
    typeof b === 'number' &&
    a > 0 &&
    Number.isSafeInteger(a) &&
    Number.isSafeInteger(b)
    ? num(b - a, bounds.ms)
    : 0
}
function terminalStatus(event: string, oom: boolean): Status {
  return event === 'execution_interrupted'
    ? 'cancelled'
    : event === 'execution_error'
      ? oom
        ? 'oom'
        : 'failed'
      : 'review'
}
export function missing(s: Signal, device: Device): Slip {
  return clean({
    ...blank,
    ...device,
    status: terminalStatus(s.event, s.oom),
    ms: clock(s.start, s.end),
    cached: num(s.cached.length, bounds.cached),
  })
}
type GraphNode = { id: string; type: string; inputs: Dict }
type Attachment = { kind: Kind; id: string; fps: number }
const pickOne = (numbers: number[]) => {
  const values = new Set(numbers.filter(Boolean))
  return values.size === 1 ? [...values][0] : 0
}
function family(nodes: GraphNode[]): Family {
  // Match only built-in families and restricted loader keys. No filename leaves this scope.
  const choices = new Set<Family>()
  const wanVersions = new Set<'wan21' | 'wan22' | 'wan'>()
  for (const { type, inputs } of nodes) {
    const identifiers = [type]
    if (/(?:Checkpoint|UNET|DiffusionModel|Model)Loader|LoaderSimple/i.test(type)) {
      for (const key of ['unet_name', 'ckpt_name', 'model_name', 'model']) {
        const stem = str(inputs[key]).split(/[\\/]/).pop() || ''
        identifiers.push(stem)
        // Only a versioned model name is evidence. The conditioning node alone
        // is often shared across releases.
        const version = /^wan(?:video)?[\s._-]?v?2[._-]?([0-9])(?!\d)/i.exec(stem)
        if (version)
          wanVersions.add(version[1] === '2' ? 'wan22' : version[1] === '1' ? 'wan21' : 'wan')
      }
    }
    for (const key of identifiers) {
      if (
        /^(?:wan(?:[\s._-]?2|video|image|first|camera|animate|character|track|i2v|vace|t2v)|wan[-_])/i.test(
          key,
        )
      )
        choices.add('wan')
      else if (/^(?:ltx[-_.]?v|ltx[-_.]?2|ltxvideo)/i.test(key)) choices.add('ltx')
      else if (/^hunyuan[-_]?video|^hy[-_]?video/i.test(key)) choices.add('hy')
      else if (/^(?:minimax[-_]?h3|pi[-_]?h3|fasth3|h3video)/i.test(key)) choices.add('h3')
      else if (/^(?:flux[._\d-]|fluxguidance)/i.test(key)) choices.add('flux')
      else if (/^(?:sd[-_]?xl|stable[-_]?diffusion[-_]?xl)/i.test(key)) choices.add('sdxl')
      else if (/^(?:sd[-_]?[123]|stable[-_]?diffusion[-_][123]|v1-5-pruned)/i.test(key))
        choices.add('sd')
      else if (/^qwen[-_]?image/i.test(key)) choices.add('qwen')
      else if (/^cosmos/i.test(key)) choices.add('cosmos')
      else if (/^cogvideo/i.test(key)) choices.add('cog')
      else if (/^z[-_]?image/i.test(key)) choices.add('zimage')
    }
  }
  if (choices.size === 1 && choices.has('wan') && wanVersions.size === 1) return [...wanVersions][0]
  return choices.size === 1 ? [...choices][0] : 'other'
}
function collectFiles(outputs: unknown): Attachment[] {
  const files: Attachment[] = []
  for (const [id, payload] of Object.entries(object(outputs))) {
    const result = object(payload)
    const seen = new Set<string>()
    for (const key of ['videos', 'gifs', 'images']) {
      for (const x of list(result[key])) {
        if (!isObject(x) || x.type !== 'output' || typeof x.filename !== 'string') continue
        const unique = str(x.subfolder) + '/' + x.filename
        if (seen.has(unique)) continue
        seen.add(unique)
        const path = x.filename.slice(-12)
        const animated = list(result.animated)[0] === true || result.animated === true
        const isVideo =
          /\.(?:mp4|webm|mov|mkv|avi|m4v|gif)$/i.test(path) ||
          (/\.(webp|png|avif)$/i.test(path) &&
            (animated || (key === 'gifs' && x.format !== 'image/png')))
        if (isVideo || /\.(?:png|jpe?g|avif|jxl|webp|tiff?|bmp|exr)$/i.test(path))
          files.push({
            id,
            kind: isVideo ? 'video' : 'image',
            fps: isVideo ? num(x.frame_rate, bounds.fps, true) : 0,
          })
      }
    }
  }
  return files
}
function sourceId(input: unknown) {
  return Array.isArray(input) &&
    input.length === 2 &&
    Number.isInteger(input[1]) &&
    input[1] >= 0 &&
    (typeof input[0] === 'string' || Number.isSafeInteger(input[0]))
    ? String(input[0])
    : null
}
function ancestry(graph: Dict, roots: string[]): GraphNode[] {
  const queue = [...roots]
  const seen = new Set<string>()
  const result: GraphNode[] = []
  while (queue.length) {
    const id = queue.pop()!
    if (seen.has(id) || !Object.hasOwn(graph, id)) continue
    seen.add(id)
    const node = object(graph[id]),
      type = str(node.class_type)
    if (!type) continue
    const inputs = object(node.inputs)
    result.push({ id, type, inputs })
    for (const input of Object.values(inputs)) {
      const parent = sourceId(input)
      if (parent) queue.push(parent)
    }
  }
  return result
}
function mediaType(nodes: GraphNode[]): Kind {
  if (
    nodes.some((n) => /Video|VHS_|AnimateDiff|SaveAnimated|LTXV|HunyuanVideo|CogVideo/i.test(n.type))
  )
    return 'video'
  return nodes.some((n) => /SaveImage|LatentImage|ImageScale|EmptyImage/i.test(n.type))
    ? 'image'
    : 'other'
}
const dimension =
  /^(?:Empty.*(?:LatentImage|LatentVideo|VideoLatent|Video|Latent|Image)|.*(?:ImageToVideo|TextToVideo|FirstLastFrameToVideo|LatentVideo)|WanVideoEmptyEmbeds|LTXVImgToVideo|ImageScale|VHS_LoadVideo|H3.*Video)/i
const sampler =
  /^(?:KSampler(?:Advanced|SelectSteps|With.*)?|SamplerCustom(?:Advanced)?|WanVideoSampler(?:FromSettings|v2)?|.*KSampler(?:Advanced)?|.*VideoSampler|.*H3Sampler|FluxSampler|.*UltimateSDUpscale)$/i
const scheduler =
  /^(?:(?:Basic|Karras|Exponential|Polyexponential|Laplace|SDTurbo|BetaSampling|VP|LTXV)Scheduler|WanVideoScheduler(?:v2)?)$/i
const isVideoMaker =
  /CreateVideo|VHS_VideoCombine|VideoCombine|SaveAnimated|SaveWebm|SaveVideo|VideoToAnimated/i
const frameChanging =
  /interpolat|rife|vfi|frame.?blend|frame.?duplic|Video.?Trim|TrimVideo|PingPong|Video.?Slice|ConcatenateVideo|ImageFromBatch|ImageBatch|FrameRate|RepeatImageBatch|SelectEvery|VHS_(?:Merge|Split|Duplicate|Select)(?:Latents|Images|Masks)/i
const resize =
  /Upscale|Crop|PadImage|ImageResize|Rescale|LatentResize|ResizeImage|ResizeVideo|ExtendVideo|Rotate|ScaleBy|Composite|Outpaint/i
function configuredSteps(nodes: GraphNode[], sampler: GraphNode) {
  // Only a direct settings/sigma source governs this sampler. Other schedules
  // can feed unrelated conditioning, or be split into unknown partial ranges.
  const linked = (input: unknown) => {
    const id = sourceId(input)
    return id ? nodes.find((n) => n.id === id) : undefined
  }
  const config = linked(sampler.inputs.sampler_inputs)
  const source =
    sampler.type === 'WanVideoSamplerFromSettings' && config?.type === 'WanVideoSamplerSettings'
      ? config
      : sampler
  const schedule = linked(source.inputs.sigmas) ?? linked(source.inputs.scheduler)
  return pickOne([
    num(source.inputs.steps, bounds.steps),
    schedule && scheduler.test(schedule.type) ? num(schedule.inputs.steps, bounds.steps) : 0,
  ])
}
function configuredFrames(sizes: GraphNode[], producers: GraphNode[]) {
  const lengths: number[] = []
  for (const { type, inputs } of sizes) {
    for (const key of ['length', 'num_frames', 'frames']) {
      if (!Object.hasOwn(inputs, key)) continue
      const frames = num(inputs[key], bounds.frames)
      if (!frames || (inputs.batch_size != null && inputs.batch_size !== 1)) return 0
      // WanVideoWrapper's image encoder rounds down to a 4n + 1 frame count.
      lengths.push(type === 'WanVideoImageToVideoEncode' ? frames - ((frames - 1) % 4) : frames)
    }
  }
  if (lengths.length) return pickOne(lengths)
  // An empty image used as conditioning is not a count of output frames.
  const sources = new Set(producers.map((n) => sourceId(n.inputs.images)))
  return pickOne(
    sizes
      .filter((n) => n.type === 'EmptyImage' && sources.has(n.id))
      .map((n) => num(n.inputs.batch_size, bounds.frames)),
  )
}
function params(nodes: GraphNode[], kind: Kind, multiple: boolean) {
  const samplers = nodes.filter((n) => sampler.test(n.type))
  const sizes = nodes.filter((n) => dimension.test(n.type))
  const producers = nodes.filter((n) => isVideoMaker.test(n.type))
  const field = (nodes: GraphNode[], keys: string[], max: number, frac = false) =>
    pickOne(nodes.flatMap((n) => keys.map((k) => num(n.inputs[k], max, frac))))
  const dims = !multiple && !nodes.some((n) => resize.test(n.type))
  const width = dims ? field(sizes, ['width'], bounds.width) : 0
  const height = dims ? field(sizes, ['height'], bounds.height) : 0
  const steps = samplers.length === 1 ? configuredSteps(nodes, samplers[0]) : 0
  const isClip = kind === 'video' && !multiple
  const fps = isClip ? field(producers, ['fps', 'frame_rate'], bounds.fps, true) : 0
  const changed = nodes.some(
    (n) =>
      frameChanging.test(n.type) ||
      n.inputs.extra_latents != null ||
      n.inputs.add_cond_latents != null ||
      n.inputs.meta_batch != null ||
      (n.inputs.audio != null &&
        (n.inputs.trim_to_audio === true ||
          n.inputs.trim_to_audio === 'True' ||
          Array.isArray(n.inputs.trim_to_audio))) ||
      n.inputs.pingpong === true ||
      Array.isArray(n.inputs.pingpong) ||
      Array.isArray(n.inputs.loop_count) ||
      !!num(n.inputs.loop_count, 1000),
  )
  const frames = isClip && !changed ? configuredFrames(sizes, producers) : 0
  const duration = fps && frames ? num(frames / fps, bounds.duration, true) : 0
  const task: Task =
    kind !== 'video'
      ? 'other'
      : nodes.some((n) => n.inputs.start_image != null && n.inputs.end_image != null)
        ? 'flf'
        : nodes.some(
              (n) =>
                /ImageToVideo|ImgToVideo|WanI2V|FirstLastFrameToVideo/i.test(n.type) &&
                ['start_image', 'end_image', 'image', 'init_image', 'start_frame'].some(
                  (k) => n.inputs[k] != null,
                ),
            )
          ? 'i2v'
          : nodes.some((n) => /TextToVideo|T2V/i.test(n.type))
            ? 't2v'
            : 'other'
  return { samplers, task, width, height, frames, fps, duration, steps }
}
// Read one completed history item, never the live graph (which may already have changed).
export function capture(data: unknown, signal: Signal, device: Device, client?: string): Slip | null {
  if (!idOK(signal.id) || !isObject(data) || !Object.hasOwn(data, signal.id)) return null
  const job = object(data[signal.id]),
    prompt = list(job.prompt),
    graph = object(prompt[2])
  if (prompt[1] !== signal.id || Object.keys(graph).length > 50000) return null
  const owner = object(prompt[3]).client_id
  if (client && typeof owner === 'string' && owner !== client) return null
  const history = object(job.status)
  const messages = list(history.messages).filter(
    (m) =>
      Array.isArray(m) &&
      isObject(m[1]) &&
      m[1].prompt_id === signal.id &&
      (m[0] === 'execution_start' || m[0] === 'execution_cached' || terminal.includes(m[0])),
  )
  const timeline = messages.filter((m) => m[0] !== 'execution_cached')
  if (
    timeline.length !== 2 ||
    timeline[0][0] !== 'execution_start' ||
    timeline[1][0] !== signal.event ||
    !terminal.includes(signal.event)
  )
    return null
  const start = timeline[0][1],
    end = timeline[1]
  if (signal.start && start.timestamp && signal.start !== start.timestamp) return null
  if (signal.end && end[1].timestamp && signal.end !== end[1].timestamp) return null
  const ms = clock(start.timestamp, end[1].timestamp)
  // Require a single ordered start → cache → terminal sequence for new timings.
  const cache = messages.length === 3 && messages[1][0] === 'execution_cached' ? messages[1][1] : null
  const evidence =
    Array.isArray(cache?.nodes) &&
    (cache.timestamp == null ||
      (Number.isSafeInteger(cache.timestamp) &&
        cache.timestamp >= start.timestamp &&
        cache.timestamp <= end[1].timestamp)) &&
    cache.nodes.length <= bounds.cached &&
    cache.nodes.every(
      (id: unknown) => (typeof id === 'string' && id.length > 0) || Number.isSafeInteger(id),
    )
  const cached = evidence ? new Set<string>(cache.nodes.map(String)) : new Set(signal.cached)
  const outputs = collectFiles(job.outputs)
  // If both a poster and video were saved, inspect the branch that wrote video.
  const selected = outputs.some((x) => x.kind === 'video')
    ? outputs.filter((x) => x.kind === 'video')
    : outputs
  const roots = selected.length
    ? [...new Set(selected.map((x) => x.id))]
    : list(prompt[4]).map(String)
  const nodes = ancestry(graph, roots.length ? roots : Object.keys(graph))
  const kind = selected[0]?.kind || mediaType(nodes)
  const { samplers, ...fields } = params(nodes, kind, roots.length > 1)
  // VideoHelperSuite records the resolved frame rate even when a graph link supplies it.
  if (selected.length === 1 && selected[0].fps && kind === 'video') {
    fields.fps = selected[0].fps
    fields.duration = fields.frames ? num(fields.frames / fields.fps, bounds.duration, true) : 0
  }
  const details = {
    ...blank,
    ...device,
    ...fields,
    ms,
    kind,
    family: family(nodes),
    cached: num(cached.size, bounds.cached),
    samplers: num(samplers.length, bounds.samplers),
    files: num(selected.length, bounds.files),
  }
  if (signal.event !== 'execution_success') {
    return clean({ ...details, status: terminalStatus(signal.event, isOOM(end[1]) || signal.oom) })
  }
  const complete = history.completed === true && history.status_str === 'success'
  const cachedSample = samplers.some((n) => cached.has(n.id))
  const cachedOutput = roots.some((id) => cached.has(id))
  if (
    complete &&
    evidence &&
    ((!!samplers.length && samplers.every((n) => cached.has(n.id))) ||
      (roots.length > 0 && roots.every((id) => cached.has(id))))
  ) {
    return clean({ ...details, status: 'cached', ms: 0 })
  }
  // Require explicit evidence of cache state and a single identifiable output path.
  const fresh =
    complete &&
    ms > 0 &&
    evidence &&
    signal.cached.every((id) => cached.has(id)) &&
    !cachedOutput &&
    !cachedSample &&
    roots.length === 1 &&
    selected.length === outputs.length &&
    !!details.files &&
    nodes.some((n) => n.id === roots[0])
  const status: Status = !fresh ? 'review' : samplers.length ? 'sampled' : 'exported'
  return clean({ ...details, status })
}
