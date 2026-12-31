import { Preview } from './Preview.tsx'
import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { paintComparison, previewPNG } from './art.ts'
import { save } from './Share.tsx'
import { tr } from './format.ts'
import { Icon } from './icons.tsx'
import type { Series } from './duel.ts'
import type { Lang } from './records.ts'

type Props = { a: Series; b: Series; lang: Lang; hide: boolean; demo: boolean; report: string }
export function DuelCard({ a, b, lang: l, hide, demo, report }: Props) {
  const t = tr(l)
  const canvas = useRef<HTMLCanvasElement>(null)
  const revision = useRef(0)
  const [error, fail] = useState(false)
  const [available, ready] = useState(false)
  useLayoutEffect(() => {
    fail(false)
    ready(!!canvas.current && paintComparison(canvas.current, a, b, l, hide, demo))
    return () => {
      revision.current++
    }
  }, [report, hide, l, demo])
  const download = async () => {
    if (!available || !canvas.current) return
    const epoch = ++revision.current
    const current = () => epoch === revision.current
    fail(false)
    try {
      const blob = await previewPNG(canvas.current, current)
      if (current())
        save(blob, demo ? 'renderslip-comparison-sample.png' : 'renderslip-comparison.png')
    } catch {
      if (current()) fail(true)
    }
  }
  return (
    <section class="duel-card" aria-label={t('Comparison card', '对比图')}>
      <Preview lang={l} canvas={canvas} stamp={report || ''}>
        <canvas
          ref={canvas}
          role="img"
          width="1440"
          height="900"
          aria-label={t(
            'Selected groups on the same time scale. Values shown in the comparison.',
            '与当前对比一致的两组复测图，共用时间刻度。',
          )}
        />
      </Preview>
      <button class="full" disabled={!available} onClick={download} type="button">
        <Icon name="download" />
        {demo ? t('Save sample card', '保存示例对比图') : t('Save comparison PNG', '保存对比图 PNG')}
      </button>
      <p class="hint" role="status">
        {error
          ? t('Could not save this image. Try again.', '图片保存失败，请重试。')
          : hide
            ? t(
                'Hardware hidden in both the card and Markdown.',
                '对比图和 Markdown 已隐藏设备和内存。',
              )
            : t('Device details included. No links or QR codes.', '图中含硬件信息，无链接或二维码。')}
      </p>
    </section>
  )
}
