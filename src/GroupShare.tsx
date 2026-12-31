import { Preview } from './Preview.tsx'
import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { paintRepeats, previewPNG } from './art.ts'
import { tr } from './format.ts'
import { repeatMarkdown } from './repeatText.ts'
import { save } from './Share.tsx'
import { groupURL } from './seriesLink.ts'
import { Icon } from './icons.tsx'
import type { Entry } from './session.ts'
import type { Lang } from './records.ts'

type Props = {
  members: Entry[]
  lang: Lang
  hide: boolean
  demo?: boolean
  onMask?: (hidden: boolean) => void
}

// Only allocate a full-sized canvas for a report the user is looking at.
export function ShareGroup(props: Props) {
  const [open, setOpen] = useState(false)
  return (
    <details class="group-copy" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{tr(props.lang)('Share group', '分享复测报告')}</summary>
      {open && <GroupPreview {...props} />}
    </details>
  )
}

export function GroupPreview({ members, lang: l, hide: hidden, demo = false, onMask }: Props) {
  const t = tr(l)
  const rows = members.map((e) => e.slip)
  const report = repeatMarkdown(rows, l, hidden)
  // This link includes conditions needed for independent regrouping.
  const href = !demo && !hidden ? groupURL(rows, l) : null
  const [fallback, manual] = useState(false)
  const [notice, display] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef(0)
  const [available, ready] = useState(false)
  // The report includes all printed values. New data or a privacy change invalidates pending copies.
  useLayoutEffect(() => {
    display('')
    manual(false)
    ready(!!canvas.current && !!report && paintRepeats(canvas.current, rows, l, hidden, demo))
    return () => {
      active.current++
    }
  }, [report, hidden, demo, l, href])
  const perform = async (action: 'png' | 'text' | 'link') => {
    if (!report || !canvas.current) return
    const request = ++active.current
    const current = () => active.current === request
    display('')
    manual(false)
    try {
      if (action === 'png') {
        const blob = await previewPNG(canvas.current, current)
        if (current()) save(blob, demo ? 'renderslip-repeats-sample.png' : 'renderslip-repeats.png')
      } else if (action === 'link') {
        if (!href) return
        await navigator.clipboard.writeText(href)
        if (current()) display(t('Group link copied', '已复制复测链接'))
      } else if (!demo) {
        await navigator.clipboard.writeText(report)
        if (current()) display(t('Report copied', '已复制报告'))
      }
    } catch {
      if (current() && action === 'link') manual(true)
      if (current())
        display(
          action === 'png'
            ? t('Could not save the image.', '图片保存失败。')
            : t('Select and copy the text below.', '请选中下方文字手动复制。'),
        )
    }
  }
  if (!report) return null
  return (
    <div class="group-preview">
      {!demo && (
        <label class="choice">
          <input
            type="checkbox"
            checked={hidden}
            onChange={(e) => onMask?.(e.currentTarget.checked)}
          />
          {t('Hide device and memory', '隐藏设备和内存')}
        </label>
      )}
      <Preview lang={l} canvas={canvas} stamp={report || ''}>
        <canvas
          class="print"
          width="1440"
          height="810"
          role="img"
          aria-label={
            demo
              ? t('Illustrative repeat card', '复测示例图')
              : t('Repeat card for the group above', '上方复测组的分享图片')
          }
          ref={canvas}
        />
      </Preview>
      <div class="actions">
        <button disabled={!available} class={demo ? '' : 'primary'} onClick={() => perform('png')}>
          <Icon name="download" size={16} />
          {demo ? t('Save sample PNG', '保存示例图') : t('Save PNG', '保存图片')}
        </button>
        {!demo && (
          <button
            onClick={() => perform('text')}
            aria-label={t('Copy group report', '复制复测报告')}
            title={t('Copy group report', '复制复测报告')}
          >
            <Icon name="copy" size={16} />
            {t('Copy group report', '复制复测报告')}
          </button>
        )}
      </div>
      {!demo &&
        (href ? (
          <div class="share-series">
            <button class="full" onClick={() => perform('link')}>
              <Icon name="link" />
              {t('Copy group link', '复制复测链接')}
            </button>
            <p class="hint">
              {t(
                'Opens the chart in a browser. Anyone with this link can see all times, settings, device and memory.',
                '收件人可直接打开图表，看到各次用时、参数、设备和内存。',
              )}
            </p>
            {fallback && (
              <input
                type="text"
                class="manual"
                aria-label={t('Group link', '复测链接')}
                readOnly
                value={href}
                onFocus={(e) => e.currentTarget.select()}
              />
            )}
          </div>
        ) : (
          hidden && (
            <p class="hint series-private">
              {t(
                'Links need device details to match runs. Share the masked image or Markdown. Existing links still show hardware.',
                '复测链接包含设备信息。可分享已隐藏硬件的图片或 Markdown，原有链接仍含设备信息。',
              )}
            </p>
          )
        ))}
      <div class="announce" role="status">
        {notice}
      </div>
      {!demo && (
        <label class="group-markdown">
          Markdown
          <textarea
            class="manual"
            aria-label={t('Group Markdown', '本组 Markdown')}
            readOnly
            spellcheck={false}
            value={report}
            onFocus={(e) => e.currentTarget.select()}
          />
        </label>
      )}
    </div>
  )
}
