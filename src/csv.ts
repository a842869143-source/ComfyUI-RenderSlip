import { hardware, families, isFailed, isTimed, redact } from './records.ts'
import type { Slip } from './records.ts'

// Keep diagnostics alongside successes, but never put a cache hit, error or
// uncertain run in a timing column that could be averaged as sample time.
export function csv(rows: Slip[], hide: boolean) {
  const header = [
    'run',
    'status',
    'kind',
    'sampling_run_ms',
    'processing_ms',
    'stopped_after_ms',
    'model_family',
    'task',
    'device',
    'vram_gib',
    'system_ram_gib',
    'width',
    'height',
    'clip_seconds',
    'frames',
    'fps',
    'steps',
    'samplers',
    'cached_nodes',
    'saved_files',
    'media_source',
    'user_checked',
  ]
  const lines = rows
    .slice()
    .reverse()
    .map((raw, i) => {
      const r = redact(raw, hide)
      return [
        i + 1,
        r.status,
        r.kind,
        r.status === 'sampled' && isTimed(r) ? r.ms : '',
        r.status === 'exported' && isTimed(r) ? r.ms : '',
        isFailed(r) && r.ms ? r.ms : '',
        families[r.family],
        r.task,
        hardware[r.device],
        r.vram || '',
        r.ram || '',
        r.width || '',
        r.height || '',
        r.duration || '',
        r.frames || '',
        r.fps || '',
        r.steps || '',
        r.samplers,
        r.cached,
        r.files,
        r.origin,
        r.confirmed ? 'yes' : 'no',
      ]
        .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
        .join(',')
    })
  return '\uFEFF' + [header.join(','), ...lines].join('\r\n') + '\r\n'
}
