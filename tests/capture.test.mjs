import { test } from 'node:test'
import assert from 'node:assert/strict'
import { capture, isOOM, machine, missing } from '../src/capture.ts'
import {
  canShare,
  isSample,
  isTimed,
  pack,
  realTimeFactor,
  receiptJSON,
  shareURL,
} from '../src/records.ts'
import { job, stats } from './fixtures.mjs'

const device = machine(stats)
const run = (j = job()) => capture(j.data, j.signal, device, 'tab1')
test('video capture uses history, actual job timing, and the output ancestry', () => {
  const j = job()
  j.graph['99'] = { class_type: 'UNETLoader', inputs: { unet_name: 'ltx-video.safetensors' } }
  j.graph['98'] = { class_type: 'KSampler', inputs: { steps: 50 } }
  assert.deepEqual(run(j), {
    status: 'sampled',
    kind: 'video',
    family: 'wan22',
    task: 'i2v',
    device: '4060l',
    vram: 8,
    ram: 32,
    ms: 268400,
    width: 832,
    height: 480,
    frames: 81,
    fps: 16,
    duration: 5.063,
    steps: 20,
    cached: 1,
    samplers: 1,
    files: 1,
    origin: 'graph',
    confirmed: false,
  })
  assert.ok(isSample(run(j)))
  assert.ok(Math.abs(realTimeFactor(run(j)) - 53) < 0.1)
})
test('no prompt, raw model, file, seed, directory, exception, CLI or private identifiers survive', () => {
  for (const event of ['execution_success', 'execution_error', 'execution_interrupted']) {
    const row = run(job({ event }))
    for (const value of [JSON.stringify(row), pack(row), receiptJSON([row]), shareURL([row], 'en')]) {
      assert.doesNotMatch(
        value,
        /secret|private|sensitive|\.safetensors|77336778|sample-1|tab1|Traceback/i,
      )
    }
  }
})
test('skipped sampler or output is never a fast generation', () => {
  for (const cached of [['4'], ['9'], ['9', '5', '2', '4']]) {
    const row = run(job({ cached, ms: 1 }))
    assert.equal(row.status, 'cached')
    assert.equal(row.ms, 0)
    assert.equal(isTimed(row), false)
    assert.throws(() => shareURL([row], 'en'))
  }
})
test('multi-stage sampling is distinct from mixed cache reuse', () => {
  const j = job()
  j.graph['12'] = { class_type: 'KSamplerAdvanced', inputs: { steps: 8, latent_image: ['4', 0] } }
  j.graph['5'].inputs.samples = ['12', 0]
  const fresh = run(j)
  assert.equal(fresh.samplers, 2)
  assert.equal(fresh.steps, 0)
  assert.equal(fresh.status, 'sampled')
  j.messages[1][1].nodes = ['4']
  assert.equal(run(j).status, 'review')
  j.messages[1][1].nodes.push('12')
  assert.equal(run(j).status, 'cached')
})
test('absent cache evidence, partial history and previews cannot be reported', () => {
  const mutations = [
    (j) => j.messages.splice(1, 1),
    (j) => (j.item.status.completed = false),
    (j) => (j.item.status.status_str = 'error'),
    (j) => (j.item.outputs = {}),
    (j) => (j.item.outputs['9'].images[0].type = 'temp'),
    (j) => (j.item.outputs['9'].images[0].type = 'input'),
    (j) => (j.item.outputs['9'].images[0].filename = 'test.txt'),
    (j) => (j.item.outputs['10'] = j.item.outputs['9']),
    (j) => (j.item.outputs['10'] = { images: [{ filename: 'test.png', type: 'output' }] }),
    (j) => delete j.graph['9'],
  ]
  for (const change of mutations) {
    const j = job()
    change(j)
    assert.equal(run(j).status, 'review', String(change))
    assert.equal(canShare(run(j)), false)
  }
})
test('never attribute another prompt or a foreign tab to this execution', () => {
  const mismatches = [
    (j) => (j.signal.id = '../jobs'),
    (j) => j.signal.start++,
    (j) => j.signal.end++,
    (j) => (j.signal.event = 'execution_error'),
    (j) => (j.item.prompt[1] = 'wrong'),
    (j) => (j.item.prompt[3].client_id = 'other'),
    (j) => j.messages.pop(),
    (j) => (j.messages[2][1].prompt_id = 'someone-else'),
  ]
  for (const change of mismatches) {
    const j = job()
    change(j)
    assert.equal(run(j), null)
  }
  assert.equal(capture({}, job().signal, device), null)
})
test('clock rejects zero, negative, fractional or implausible execution intervals', () => {
  for (const ms of [0, -10, 1.5, 604800001]) {
    const row = run(job({ ms }))
    assert.equal(row.ms, 0)
    assert.equal(row.status, 'review')
  }
  assert.equal(run(job({ ms: 1 })).ms, 1)
})
test('video interpolation and resizing clear uncertain media fields', () => {
  const j = job()
  j.graph['10'] = { class_type: 'RIFE VFI', inputs: { images: ['5', 0] } }
  j.graph['11'] = { class_type: 'ImageUpscaleWithModel', inputs: { image: ['10', 0] } }
  j.graph['6'].inputs.images = ['11', 0]
  const row = run(j)
  assert.equal(row.width, 0)
  assert.equal(row.height, 0)
  assert.equal(row.duration, 0)
  assert.equal(row.frames, 0)
  assert.equal(row.fps, 16)
  assert.equal(realTimeFactor(row), null)
})
test('unknown model, conflicting evidence, or unknown sampler does not invent measured values', () => {
  const j = job()
  j.graph['1'].inputs.unet_name = 'ltxv.safetensors'
  assert.equal(run(j).family, 'other')
  j.graph['4'].class_type = 'ProprietaryGenerator'
  assert.equal(run(j).status, 'exported')
  assert.equal(isSample(run(j)), false)
  assert.equal(realTimeFactor(run(j)), null)
})
test('stock, animated and VideoHelperSuite output shapes; ignore duplicate file references', () => {
  const movie = job()
  movie.item.outputs['9'].gifs = movie.item.outputs['9'].images
  movie.item.outputs['9'].images[0].filename = 'animation.webp'
  assert.equal(run(movie).kind, 'video')
  assert.equal(run(movie).files, 1)
  movie.item.outputs['9'].images = []
  movie.item.outputs['9'].gifs[0].filename = 'clip.webm'
  assert.equal(run(movie).kind, 'video')
  const image = job({ video: false })
  image.item.outputs['6'].images.push({ type: 'output', filename: 'second.jpg' })
  assert.equal(run(image).kind, 'image')
  assert.equal(run(image).duration, 0)
  assert.equal(run(image).files, 2)
})
test('node parameters come from the right model and scheduler', () => {
  for (const [name, expected] of Object.entries({
    'LTX-2.3.safetensors': 'ltx',
    'hunyuan_video_1.5.safetensors': 'hy',
    'flux1-dev.safetensors': 'flux',
    'z-image-turbo.safetensors': 'zimage',
    'Qwen_Image.safetensors': 'qwen',
    'foo.safetensors': 'other',
  })) {
    const j = job()
    j.graph['1'].inputs.unet_name = name
    j.graph['3'].class_type = 'EmptyHunyuanLatentVideo'
    j.graph['4'].class_type = 'SamplerCustomAdvanced'
    delete j.graph['4'].inputs.steps
    j.graph['4'].inputs.sigmas = ['10', 0]
    j.graph['10'] = { class_type: 'BasicScheduler', inputs: { steps: 16 } }
    const row = run(j)
    assert.equal(row.family, expected)
    assert.equal(row.steps, 16)
    assert.equal(row.task, 'other')
  }
})
test('failure, out-of-memory and interruption stay separate from completed runs', () => {
  for (const [event, error, expected] of [
    ['execution_interrupted', '', 'cancelled'],
    ['execution_error', 'torch.OutOfMemoryError', 'oom'],
    ['execution_error', 'RuntimeError', 'failed'],
  ]) {
    const j = job({ event, error })
    const row = run(j)
    assert.equal(row.status, expected)
    assert.equal(isTimed(row), false)
    assert.equal(canShare(row), true)
    assert.equal(realTimeFactor(row), null)
    assert.equal(row.files, 0)
  }
  assert.equal(isOOM({ exception_type: 'RuntimeError', exception_message: 'out of memory' }), false)
  assert.equal(missing(job().signal, device).status, 'review')
})
test('distinguish mobile, desktop, VRAM variants, Apple shared memory and CPU', () => {
  const gpu = (name, vram = 8, type = 'cuda') =>
    machine({ devices: [{ name, vram_total: vram * 2 ** 30, type }] }).device
  assert.equal(gpu('cuda:0 NVIDIA GeForce RTX 5070 Ti Laptop GPU : cudaMallocAsync', 12), '5070til')
  assert.equal(gpu('NVIDIA GeForce RTX 5070 Ti', 16), '5070ti')
  assert.equal(gpu('NVIDIA GeForce RTX 4060 Ti', 16), '4060ti16')
  assert.equal(gpu('NVIDIA GeForce RTX 4060 Ti', 8), '4060ti')
  assert.equal(gpu('NVIDIA GeForce RTX 4060 Ti', 12), 'cuda')
  assert.equal(gpu('AMD Radeon RX 7900 XTX', 24, 'hip'), '7900xtx')
  assert.equal(gpu('NVIDIA Super Private Internal Name', 4), 'cuda')
  assert.deepEqual(machine({ devices: [{ name: 'Apple', type: 'mps', vram_total: 34 * 2 ** 30 }] }), {
    device: 'apple',
    vram: 0,
    ram: 0,
  })
  assert.equal(gpu('cpu', 31, 'cpu'), 'cpu')
  assert.equal(machine(null).device, 'unknown')
})
test('WanVideoWrapper and VideoHelperSuite keep resolved output frame rate and discard embedded paths', () => {
  const j = job()
  j.graph['3'] = {
    class_type: 'WanVideoImageToVideoEncode',
    inputs: { start_image: ['7', 0], end_image: ['7', 0], width: 832, height: 480, num_frames: 81 },
  }
  j.graph['4'].class_type = 'WanVideoSampler'
  j.graph['9'] = {
    class_type: 'VHS_VideoCombine',
    inputs: { images: ['5', 0], frame_rate: ['20', 0] },
  }
  j.item.outputs['9'] = {
    gifs: [
      {
        type: 'output',
        filename: 'private-video.mp4',
        fullpath: 'private-fullpath',
        workflow: 'private-workflow',
        frame_rate: 24,
      },
    ],
  }
  const row = run(j)
  assert.equal(row.status, 'sampled')
  assert.equal(row.fps, 24)
  assert.equal(row.duration, 3.375)
  assert.equal(row.task, 'flf')
  assert.doesNotMatch(JSON.stringify(row), /private/i)
  j.graph['3'].inputs.extra_latents = ['7', 0]
  assert.equal(run(j).duration, 0)
  j.item.outputs['9'].gifs[0].type = 'temp'
  assert.equal(run(j).status, 'review')
})
test('Wan versions use explicit loader hints and fall back to generic when conflicting', () => {
  for (const [stem, expected] of [
    ['Wan2.1-i2v.safetensors', 'wan21'],
    ['wan_2_2_fp8.safetensors', 'wan22'],
    ['wan2.25.safetensors', 'wan'],
    ['wanvideo.safetensors', 'wan'],
    ['wan2.5.safetensors', 'wan'],
    ['unknown.safetensors', 'wan'],
  ]) {
    const j = job()
    j.graph['1'].inputs.unet_name = stem
    assert.equal(run(j).family, expected)
  }
  const j = job()
  j.graph['11'] = { class_type: 'UNETLoader', inputs: { unet_name: 'wan2.1-i2v.safetensors' } }
  j.graph['4'].inputs.other_model = ['11', 0]
  assert.equal(run(j).family, 'wan')
})
