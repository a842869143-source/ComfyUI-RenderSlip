// These names mirror the supported RenderSlip v1 hardware IDs.
// Additional names are kept distinct and are never coerced to a nearby card.
export const supported: Record<string, string> = {
  '3050': 'RTX 3050',
  '3060': 'RTX 3060',
  '3070': 'RTX 3070',
  '3080': 'RTX 3080',
  '3090': 'RTX 3090',
  '4060': 'RTX 4060',
  '4070': 'RTX 4070',
  '4080': 'RTX 4080',
  '4090': 'RTX 4090',
  '5060': 'RTX 5060',
  '5070': 'RTX 5070',
  '5080': 'RTX 5080',
  '5090': 'RTX 5090',
  m5u: 'Apple M5 Ultra',
  '140t': 'Intel Arc 140T',
  a770: 'Intel Arc A770',
  b580: 'Intel Arc B580',
  '8060s': 'Radeon 8060S',
  '3060l': 'RTX 3060 Laptop',
  '3060ti': 'RTX 3060 Ti',
  '3070ti': 'RTX 3070 Ti',
  '3080-12': 'RTX 3080',
  '3080ti': 'RTX 3080 Ti',
  '3090ti': 'RTX 3090 Ti',
  '4050l': 'RTX 4050 Laptop',
  '4060l': 'RTX 4060 Laptop',
  '4060ti': 'RTX 4060 Ti',
  '4060ti16': 'RTX 4060 Ti',
  '4070l': 'RTX 4070 Laptop',
  '4070s': 'RTX 4070 SUPER',
  '4070ti': 'RTX 4070 Ti',
  '4070tis': 'RTX 4070 Ti SUPER',
  '4080l': 'RTX 4080 Laptop',
  '4080s': 'RTX 4080 SUPER',
  '4090l': 'RTX 4090 Laptop',
  '5060ti': 'RTX 5060 Ti',
  '5060ti8': 'RTX 5060 Ti',
  '5070ti': 'RTX 5070 Ti',
  '5080l': 'RTX 5080 Laptop',
  '5090l': 'RTX 5090 Laptop',
  a6000: 'RTX A6000',
  pro4000: 'RTX PRO 4000',
  pro4500: 'RTX PRO 4500',
  pro6000: 'RTX PRO 6000 Server',
  '7900xtx': 'RX 7900 XTX',
  '9070xt': 'RX 9070 XT',
}
export const platformMemory: Record<string, number | null> = {
  '3050': 8,
  '3060': 12,
  '3070': 8,
  '3080': 10,
  '3090': 24,
  '4060': 8,
  '4070': 12,
  '4080': 16,
  '4090': 24,
  '5060': 8,
  '5070': 12,
  '5080': 16,
  '5090': 32,
  m5u: null,
  '140t': null,
  a770: 16,
  b580: 12,
  '8060s': null,
  '3060l': 6,
  '3060ti': 8,
  '3070ti': 8,
  '3080-12': 12,
  '3080ti': 12,
  '3090ti': 24,
  '4050l': 6,
  '4060l': 8,
  '4060ti': 8,
  '4060ti16': 16,
  '4070l': 8,
  '4070s': 12,
  '4070ti': 12,
  '4070tis': 16,
  '4080l': 12,
  '4080s': 16,
  '4090l': 16,
  '5060ti': 16,
  '5060ti8': 8,
  '5070ti': 16,
  '5080l': 16,
  '5090l': 24,
  a6000: 48,
  pro4000: 24,
  pro4500: 32,
  pro6000: 96,
  '7900xtx': 24,
  '9070xt': 16,
}
export const hardware: Record<string, string> = {
  ...supported,
  '5070til': 'RTX 5070 Ti Laptop',
  '5070l': 'RTX 5070 Laptop',
  '5060l': 'RTX 5060 Laptop',
  '5050l': 'RTX 5050 Laptop',
  '5050': 'RTX 5050',
  '3070l': 'RTX 3070 Laptop',
  '3070til': 'RTX 3070 Ti Laptop',
  '3080l': 'RTX 3080 Laptop',
  '3080til': 'RTX 3080 Ti Laptop',
  '3050l': 'RTX 3050 Laptop',
  '2080ti': 'RTX 2080 Ti',
  '2080': 'RTX 2080',
  '2070': 'RTX 2070',
  '2060': 'RTX 2060',
  '1080ti': 'GTX 1080 Ti',
  '1660s': 'GTX 1660 SUPER',
  a4000: 'RTX A4000',
  a5000: 'RTX A5000',
  a100: 'A100',
  h100: 'H100',
  h200: 'H200',
  b200: 'B200',
  l40s: 'L40S',
  t4: 'Tesla T4',
  pro6000w: 'RTX PRO 6000 Blackwell Workstation',
  pro5000: 'RTX PRO 5000 Blackwell',
  '7800xt': 'RX 7800 XT',
  '7900xt': 'RX 7900 XT',
  '9070': 'RX 9070',
  '6800xt': 'RX 6800 XT',
  a750: 'Intel Arc A750',
  b570: 'Intel Arc B570',
  cpu: 'CPU',
  apple: 'Apple Silicon',
  cuda: 'NVIDIA GPU',
  amd: 'AMD GPU',
  intel: 'Intel GPU',
  unknown: 'Unknown',
  hidden: 'Hidden',
}
export const families = {
  wan: 'Wan',
  wan21: 'Wan 2.1',
  wan22: 'Wan 2.2',
  ltx: 'LTX',
  hy: 'HunyuanVideo',
  h3: 'MiniMax H3',
  flux: 'FLUX',
  sd: 'Stable Diffusion',
  sdxl: 'SDXL',
  qwen: 'Qwen Image',
  cosmos: 'Cosmos',
  cog: 'CogVideo',
  zimage: 'Z-Image',
  other: 'Other',
}
export type Family = keyof typeof families
export const tasks = ['t2v', 'i2v', 'flf', 'ref', 'other'] as const
export const statuses = [
  'sampled',
  'exported',
  'review',
  'cached',
  'oom',
  'failed',
  'cancelled',
] as const
export const kinds = ['video', 'image', 'other'] as const
export const origins = ['graph', 'file', 'edited'] as const
export type Status = (typeof statuses)[number]
export type Kind = (typeof kinds)[number]
export type Task = (typeof tasks)[number]
export type Lang = 'en' | 'zh'
export interface Slip {
  status: Status
  kind: Kind
  device: string
  vram: number
  ram: number
  family: Family
  task: Task
  ms: number
  width: number
  height: number
  frames: number
  fps: number
  duration: number
  steps: number
  cached: number
  samplers: number
  files: number
  origin: (typeof origins)[number]
  confirmed: boolean
}
export const blank: Slip = {
  status: 'review',
  kind: 'other',
  device: 'unknown',
  vram: 0,
  ram: 0,
  family: 'other',
  task: 'other',
  ms: 0,
  width: 0,
  height: 0,
  frames: 0,
  fps: 0,
  duration: 0,
  steps: 0,
  cached: 0,
  samplers: 0,
  files: 0,
  origin: 'graph',
  confirmed: false,
}
export const isFailed = (r: Slip) =>
  r.status === 'oom' || r.status === 'failed' || r.status === 'cancelled'
export const isSample = (r: Slip) =>
  r.status === 'sampled' && r.kind !== 'other' && r.files > 0 && r.ms > 0 && r.samplers > 0
export const isTimed = (r: Slip) =>
  isSample(r) || (r.status === 'exported' && r.files > 0 && r.ms > 0 && r.kind !== 'other')
export const canShare = (r: Slip) => isTimed(r) || isFailed(r)
export const project = 'https://github.com/a842869143-source/ComfyUI-RenderSlip'
export const site = 'https://a842869143-source.github.io/ComfyUI-RenderSlip/'
export const renderslip = 'https://a842869143-source.github.io/renderslip/'
export const bounds = {
  ms: 604800000,
  width: 16384,
  height: 16384,
  frames: 500000,
  fps: 480,
  duration: 3600,
  steps: 10000,
  vram: 4096,
  ram: 4096,
  cached: 50000,
  samplers: 50000,
  files: 50000,
}
export const num = (n: unknown, max: number, fraction = false) =>
  typeof n === 'number' &&
  Number.isFinite(n) &&
  n > 0 &&
  n <= max &&
  (fraction || Number.isInteger(n))
    ? fraction
      ? Math.round(n * 1000) / 1000
      : n
    : 0
const numericKeys = Object.keys(bounds) as Array<keyof typeof bounds>
export function clean(r: Slip): Slip {
  if (
    !r ||
    typeof r.device !== 'string' ||
    !Object.hasOwn(hardware, r.device) ||
    typeof r.family !== 'string' ||
    !Object.hasOwn(families, r.family) ||
    !tasks.includes(r.task) ||
    !statuses.includes(r.status) ||
    !kinds.includes(r.kind) ||
    !origins.includes(r.origin) ||
    typeof r.confirmed !== 'boolean'
  )
    throw Error('Invalid receipt')
  const result: Slip = {
    ...blank,
    status: r.status,
    kind: r.kind,
    device: r.device,
    family: r.family,
    task: r.task,
    origin: r.origin,
    confirmed: r.confirmed,
  }
  for (const key of numericKeys) {
    if (num(r[key], bounds[key], key === 'fps' || key === 'duration') !== r[key])
      throw Error('Invalid number')
    result[key] = r[key]
  }
  if ((result.status === 'sampled' || result.status === 'exported') && !isTimed(result))
    throw Error('Missing evidence')
  if (result.status === 'cached' && result.ms) throw Error('No cache timing')
  if (result.confirmed && !isSample(result)) throw Error('Unconfirmed output')
  if (result.status === 'exported' && result.samplers) throw Error('Conflicting evidence')
  if (result.device === 'hidden') {
    result.vram = 0
    result.ram = 0
  }
  return result
}
export function redact(r: Slip, hide: boolean) {
  return clean(hide ? { ...r, device: 'hidden', ram: 0, vram: 0 } : r)
}
// Order is a versioned wire format. No free text, node IDs, times of day, seeds or URLs.
export function pack(r: Slip) {
  const s = clean(r)
  return [
    s.status,
    s.kind,
    s.device,
    s.family,
    s.task,
    s.origin,
    Number(s.confirmed),
    ...numericKeys.map((k) => s[k]),
  ].join('~')
}
export function unpack(value: string): Slip | null {
  if (typeof value !== 'string' || value.length > 220 || !/^[a-z0-9~.-]+$/.test(value)) return null
  const [status, kind, device, family, task, origin, confirmed, ...rest] = value.split('~')
  if (rest.length !== numericKeys.length || rest.some((x) => !/^\d{1,9}(\.\d{1,3})?$/.test(x)))
    return null
  const s = {
    ...blank,
    status,
    kind,
    device,
    family,
    task,
    origin,
    confirmed: confirmed === '1',
  } as Slip
  numericKeys.forEach((k, i) => (s[k] = Number(rest[i])))
  try {
    return pack(s) === value ? clean(s) : null
  } catch {
    return null
  }
}
export function shareURL(rows: Slip[], lang: Lang) {
  if (!rows.length || rows.length > 2 || rows.some((r) => !canShare(r)))
    throw Error('Nothing to share')
  return site + '?lang=' + lang + '#v1=' + rows.map(pack).join('!')
}
export function decodeURL(hash: string): Slip[] | null {
  if (!hash.startsWith('#v1=') || hash.length > 460) return null
  const rows = hash.slice(4).split('!').map(unpack)
  if (!rows.length || rows.length > 2 || rows.some((r) => !r || !canShare(r))) return null
  return rows as Slip[]
}
export function gpuLabel(r: Slip, lang: Lang) {
  if (r.device === 'unknown') return lang === 'zh' ? '设备未识别' : 'Unknown device'
  if (r.device === 'hidden') return lang === 'zh' ? '设备已隐藏' : 'Device hidden'
  return hardware[r.device] + (r.vram ? ' · ' + r.vram + ' GB' : '')
}
export function modelLabel(r: Slip, lang: Lang) {
  if (r.family !== 'other') return families[r.family]
  if (r.status === 'exported') return lang === 'zh' ? '视频或图像处理' : 'Media processing'
  return lang === 'zh' ? '模型未识别' : 'Unspecified model'
}
export function duration(ms: number, lang: Lang) {
  if (!ms) return '—'
  const zh = lang === 'zh'
  if (ms < 60000) return +(ms / 1000).toFixed(3) + (zh ? ' 秒' : 's')
  const whole = Math.floor(ms / 1000),
    h = Math.floor(whole / 3600),
    m = Math.floor(whole / 60) % 60,
    s = whole % 60
  const pad = (x: number) => String(x).padStart(2, '0')
  return (
    (h ? h + (zh ? ' 时 ' : 'h ') : '') +
    (h ? pad(m) : m) +
    (zh ? ' 分 ' : 'm ') +
    pad(s) +
    (zh ? ' 秒' : 's')
  )
}
export function size(r: Slip) {
  return r.width && r.height ? r.width + ' × ' + r.height : '—'
}
export function mediaLabel(r: Slip, lang: Lang) {
  const zh = lang === 'zh'
  if (r.kind === 'video')
    return r.duration
      ? r.duration + (zh ? ' 秒' : 's')
      : r.frames
        ? r.frames + (zh ? ' 帧' : ' frames')
        : zh
          ? '视频'
          : 'Video'
  if (r.kind === 'image') return zh ? '图片' : 'Image'
  return zh ? '任务' : 'Job'
}
export function result(r: Slip, lang: Lang) {
  const labels: Record<Status, [string, string]> = {
    sampled: ['Sampling run', '含采样'],
    exported: ['Media export', '仅处理'],
    review: ['Needs review', '待核对'],
    cached: ['Cache reused', '复用缓存'],
    oom: ['Out of memory', '内存不足'],
    failed: ['Failed', '执行失败'],
    cancelled: ['Interrupted', '已中断'],
  }
  return labels[r.status][lang === 'zh' ? 1 : 0]
}
export function timeText(r: Slip, lang: Lang) {
  return isTimed(r) ? duration(r.ms, lang) : result(r, lang)
}
export function realTimeFactor(r: Slip) {
  return isSample(r) && r.files === 1 && r.kind === 'video' && r.duration
    ? r.ms / 1000 / r.duration
    : null
}
export function toPlatform(input: Slip) {
  const r = clean(input)
  if (
    !isSample(r) ||
    !r.confirmed ||
    r.kind !== 'video' ||
    r.files !== 1 ||
    !r.width ||
    !r.height ||
    !r.duration ||
    !Object.hasOwn(supported, r.device) ||
    (platformMemory[r.device] !== null && r.vram !== platformMemory[r.device]) ||
    !['wan22', 'h3', 'hy', 'ltx'].includes(r.family)
  )
    return null
  // The core app accepts only catalogued combinations. Never substitute a desktop for a laptop.
  const run = {
    gpu: r.device,
    ram: r.ram,
    // RenderSlip v0.4 resolves the generic key to the specific Wan 2.2 release.
    family: r.family === 'wan22' ? 'wan' : r.family,
    task: r.task,
    mode: 'unspecified',
    engine: 'ComfyUI',
    width: r.width,
    height: r.height,
    clip: r.duration,
    frames: r.frames,
    fps: r.fps,
    steps: r.steps,
    outcome: 'ok',
    seconds: r.ms / 1000,
    load: 'unknown',
    peak: 0,
    timing: 'exec',
    base: '',
    edition: '',
  }
  return { schema: 'renderslip/v1', run }
}
export function platformURL(s: Slip, lang: Lang) {
  const report = toPlatform(s)
  return report
    ? renderslip +
        '?lang=' +
        lang +
        '#s1=' +
        Object.values(report.run)
          .map((v) => encodeURIComponent(v))
          .join('~')
    : null
}
export function receiptJSON(rows: Slip[]) {
  if (!rows.length || rows.length > 2 || rows.some((r) => !canShare(r)))
    throw Error('Nothing to export')
  return JSON.stringify({ schema: 'renderslip-capture/v1', runs: rows.map(clean) }, null, 2)
}
