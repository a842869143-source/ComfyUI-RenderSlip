export const stats = {
  system: { ram_total: 32 * 2 ** 30, argv: ['private-prompt'] },
  devices: [
    {
      type: 'cuda',
      name: 'cuda:0 NVIDIA GeForce RTX 4060 Laptop GPU : cudaMallocAsync',
      vram_total: 8 * 2 ** 30,
    },
  ],
}
export function job({
  id = 'sample-1',
  owner = 'tab1',
  cached = ['2'],
  start = 1000,
  ms = 268400,
  steps = 20,
  event = 'execution_success',
  error = 'RuntimeError',
  video = true,
} = {}) {
  const n = (class_type, inputs) => ({ class_type, inputs })
  const graph = {
    1: n('UNETLoader', { unet_name: 'private-models/wan2.2-SECRET.safetensors' }),
    2: n('CLIPTextEncode', { text: 'PRIVATE PROMPT', clip: ['8', 0] }),
    3: n('WanImageToVideo', { start_image: ['7', 0], width: 832, height: 480, length: 81 }),
    4: n('KSampler', {
      steps,
      seed: 77336778,
      model: ['1', 0],
      positive: ['2', 0],
      latent_image: ['3', 2],
    }),
    5: n('VAEDecode', { samples: ['4', 0] }),
    6: video ? n('CreateVideo', { images: ['5', 0], fps: 16 }) : n('SaveImage', { images: ['5', 0] }),
    7: n('LoadImage', { image: 'private-input.png' }),
    8: n('CLIPLoader', { clip_name: 'private-model' }),
    9: n('SaveVideo', { video: ['6', 0], filename_prefix: 'secret-prefix' }),
  }
  const output = video ? '9' : '6'
  const head = { prompt_id: id, timestamp: start }
  const ended = { prompt_id: id, timestamp: start + ms }
  const messages = [
    ['execution_start', head],
    ['execution_cached', { ...head, nodes: cached }],
    [
      event,
      event === 'execution_error'
        ? {
            ...ended,
            exception_type: error,
            exception_message: 'private text',
            traceback: ['private log'],
          }
        : ended,
    ],
  ]
  const ok = event === 'execution_success'
  const data = {
    [id]: {
      prompt: [
        42,
        id,
        graph,
        { client_id: owner, extra_pnginfo: { workflow: { id: 'sensitive-id' } } },
        [output],
      ],
      outputs: ok
        ? {
            [output]: {
              images: [
                {
                  type: 'output',
                  subfolder: 'private-path',
                  filename: 'secret-name.' + (video ? 'mp4' : 'png'),
                },
              ],
              animated: [video],
            },
          }
        : {},
      status: { status_str: ok ? 'success' : 'error', completed: ok, messages },
    },
  }
  return {
    data,
    graph,
    messages,
    item: data[id],
    signal: { id, start, end: start + ms, event, oom: false, cached },
  }
}
