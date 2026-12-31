import type { ComponentChildren } from 'preact'
import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import type { Lang } from './records.ts'
import { tr } from './format.ts'
import { Icon } from './icons.tsx'

// The enlarged canvas exists only while this exact preview is open.
// Copy current pixels, never recompute a receipt from the original source.
export function Preview({
  children,
  canvas,
  stamp,
  lang,
}: {
  children: ComponentChildren
  canvas: { current: HTMLCanvasElement | null }
  stamp: string
  lang: Lang
}) {
  const t = tr(lang)
  const trigger = useRef<HTMLButtonElement>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const surface = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState('')
  // Keep the chosen point in view when switching from fit to native pixels.
  const [actual, scale] = useState<{ x: number; y: number } | null>(null)
  useLayoutEffect(() => {
    const slot = surface.current
    if (!slot) return
    slot.scrollTo(
      actual ? slot.scrollWidth * actual.x - slot.clientWidth / 2 : 0,
      actual ? slot.scrollHeight * actual.y - slot.clientHeight / 2 : 0,
    )
  }, [actual])
  useLayoutEffect(() => {
    const src = canvas.current
    setSize(src ? src.width + ' × ' + src.height : '')
    const dialog = modal.current
    const slot = surface.current
    return () => {
      if (dialog?.open) dialog.close()
      slot?.replaceChildren()
    }
  }, [stamp, lang, canvas])
  function open() {
    const src = canvas.current,
      dialog = modal.current,
      slot = surface.current
    if (!src || !slot || !dialog || dialog.open || !dialog.showModal) return
    const copy = document.createElement('canvas')
    copy.width = src.width
    copy.height = src.height
    copy.setAttribute('role', 'img')
    copy.setAttribute('aria-label', src.getAttribute('aria-label') || t('Preview', '预览'))
    const ctx = copy.getContext('2d')
    if (!ctx) return
    ctx.drawImage(src, 0, 0)
    slot.replaceChildren(copy)
    scale(null)
    trigger.current?.focus({ preventScroll: true })
    dialog.showModal()
    slot.scrollTo(0, 0)
  }
  const label = t('Enlarge preview', '放大预览')
  return (
    <div
      class="art-preview"
      onClick={(e) => {
        if (e.target === canvas.current) open()
      }}
    >
      {children}
      <div class="art-caption">
        <span>
          PNG <span>{size}</span>
        </span>
        <button class="art-expand" type="button" aria-haspopup="dialog" ref={trigger} onClick={open}>
          <Icon name="expand" size={15} />
          {label}
        </button>
      </div>
      <dialog
        class="art-dialog"
        ref={modal}
        aria-label={t('Card preview', '票根大图')}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onClose={() => {
          if (!modal.current?.open) surface.current?.replaceChildren()
        }}
      >
        <div class="art-header">
          <span>RenderSlip</span>
          <button type="button" onClick={() => scale(actual ? null : { x: 0, y: 0 })}>
            <Icon name={actual ? 'expand' : 'search'} size={15} />
            {actual ? t('Fit', '适应窗口') : t('Actual size', '原始尺寸')}
          </button>
          <button
            class="art-close"
            type="button"
            aria-label={t('Close preview', '关闭预览')}
            onClick={() => modal.current?.close()}
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        <div
          class={'art-surface' + (actual ? ' actual' : '')}
          ref={surface}
          onClick={(e) => {
            if (!(e.target instanceof HTMLCanvasElement)) return
            const rect = e.target.getBoundingClientRect()
            scale(
              actual
                ? null
                : {
                    x: (e.clientX - rect.left) / rect.width,
                    y: (e.clientY - rect.top) / rect.height,
                  },
            )
            e.currentTarget.focus({ preventScroll: true })
          }}
          tabIndex={0}
          role="region"
          aria-label={t(
            'Preview, use the arrows to scroll at actual size',
            '票根预览，原始尺寸下可用方向键滚动',
          )}
        />
      </dialog>
    </div>
  )
}
