import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { paintRepeats, previewPNG } from './art.ts'
import { tr } from './format.ts'
import { repeatMarkdown } from './repeatText.ts'
import { save } from './Share.tsx'
import { Icon } from './icons.tsx'
import type { Entry } from './session.ts'
import type { Lang } from './records.ts'

type Props = { members: Entry[]; lang: Lang; hide: boolean; demo?: boolean }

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

export function GroupPreview({ members, lang: l, hide, demo = false }: Props) {
  const t = tr(l)
  const [hidden, mask] = useState(hide)
  const rows = members.map((e) => e.slip)
  const report = repeatMarkdown(rows, l, hidden)
  const [notice, display] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef(0)
  const [available, ready] = useState(false)
  // The report includes all printed values. New data or a privacy change invalidates pending copies.
  useLayoutEffect(() => {
    display('')
    ready(!!canvas.current && !!report && paintRepeats(canvas.current, rows, l, hidden, demo))
    return () => {
      active.current++
    }
  }, [report, hidden, demo, l])
  const perform = async (action: 'png' | 'text') => {
    if (!report || !canvas.current) return
    const request = ++active.current
    const current = () => active.current === request
    display('')
    try {
      if (action === 'png') {
        const blob = await previewPNG(canvas.current, current)
        if (current()) save(blob, demo ? 'renderslip-repeats-sample.png' : 'renderslip-repeats.png')
      } else if (!demo) {
        await navigator.clipboard.writeText(report)
        if (current()) display(t('Report copied', '已复制报告'))
      }
    } catch {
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
          <input type="checkbox" checked={hidden} onChange={(e) => mask(e.currentTarget.checked)} />
          {t('Hide device and memory', '隐藏设备和内存')}
        </label>
      )}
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
