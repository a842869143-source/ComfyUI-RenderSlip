import { bounds, num } from './records.ts'
import type { Slip } from './records.ts'

type Probe = Pick<Slip, 'width' | 'height' | 'duration'>
export function withMedia(row: Slip, probe: Probe): Slip {
  const width = num(probe.width, bounds.width),
    height = num(probe.height, bounds.height)
  const duration = row.kind === 'video' ? num(probe.duration, bounds.duration, true) : 0
  if (!width || !height || (row.kind === 'video' && !duration)) throw Error('Unsupported media')
  // The browser reports dimensions and container duration only. Never infer exact frames or FPS.
  return { ...row, width, height, duration, frames: 0, fps: 0, origin: 'file', confirmed: false }
}
// Only blob URLs for a file the user explicitly selects. Do not persist names, bytes or URLs.
export async function inspect(file: File, row: Slip) {
  const isClip = row.kind === 'video'
  const url = URL.createObjectURL(file)
  const elem = isClip ? document.createElement('video') : new Image()
  try {
    return await new Promise<Slip>((resolve, reject) => {
      const timer = setTimeout(() => reject(Error('Media timeout')), 12000)
      const done = () => {
        clearTimeout(timer)
        try {
          resolve(
            withMedia(
              row,
              elem instanceof HTMLVideoElement
                ? { width: elem.videoWidth, height: elem.videoHeight, duration: elem.duration }
                : { width: elem.naturalWidth, height: elem.naturalHeight, duration: 0 },
            ),
          )
        } catch (error) {
          reject(error)
        }
      }
      elem.onerror = () => {
        clearTimeout(timer)
        reject(Error('Unsupported media'))
      }
      if (elem instanceof HTMLVideoElement) {
        elem.muted = true
        elem.preload = 'metadata'
        elem.onloadedmetadata = done
      } else elem.onload = done
      elem.src = url
    })
  } finally {
    elem.onerror = null
    if (elem instanceof HTMLVideoElement) {
      elem.onloadedmetadata = null
      elem.removeAttribute('src')
      elem.load()
    } else {
      elem.onload = null
      elem.removeAttribute('src')
    }
    URL.revokeObjectURL(url)
  }
}
