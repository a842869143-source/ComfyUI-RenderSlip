import { Preview } from './Preview.tsx'
import type { ComponentChildren } from 'preact'
import { useLayoutEffect, useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { paint, previewPNG } from './art.ts'
import { markdown } from './shareText.ts'
import { clipboardText, linkFor, setting, timing, tr } from './format.ts'
import {
  gpuLabel,
  modelLabel,
  isSample,
  platformURL,
  toPlatform,
  receiptJSON,
  redact,
} from './records.ts'
import type { Lang, Slip } from './records.ts'
import { Icon } from './icons.tsx'
import { DataTable } from './Ticket.tsx'

export function save(blob: Blob, name: string) {
  const a = document.createElement('a')
  const url = URL.createObjectURL(blob)
  a.href = url
  a.download = name
  try {
    document.body.append(a)
    a.click()
  } finally {
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
}
export function external(url: string) {
  return {
    href: url,
    target: '_blank',
    rel: 'noreferrer noopener',
    referrerPolicy: 'no-referrer' as const,
  }
}
export function Card({
  rows,
  lang,
  demo,
  canvasRef,
}: {
  rows: Slip[]
  lang: Lang
  demo: boolean
  canvasRef: { current: HTMLCanvasElement | null }
}) {
  const t = tr(lang)
  useLayoutEffect(() => {
    if (canvasRef.current) paint(canvasRef.current, rows, lang, demo)
  }, [canvasRef, rows, lang, demo])
  return (
    <canvas
      class="print"
      width="1440"
      height="810"
      role="img"
      aria-label={t(
        'Run receipt with QR code. Details are listed below.',
        '带二维码的执行票根，下方列出详细数据。',
      )}
      ref={canvasRef}
    />
  )
}
export function Share({
  input,
  lang: l,
  demo = false,
  hide = false,
  onHide,
  site = false,
  children,
}: {
  input: Slip[]
  lang: Lang
  demo?: boolean
  hide?: boolean
  onHide?: (v: boolean) => void
  site?: boolean
  children?: ComponentChildren
}) {
  const t = tr(l)
  const [feedback, setFeedback] = useState<{ message: string; manual?: string } | null>(null)
  const request = useRef(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rows = useMemo(
    () => input.map((r) => redact(r, hide && !demo)),
    [input[0], input[1], demo, hide],
  )
  const row = rows[0]
  const link = linkFor(rows, l, demo)
  const appURL = !demo && rows.length === 1 ? platformURL(row, l) : null
  const name = demo ? 'renderslip-demo' : rows.length === 2 ? 'renderslip-compare' : 'renderslip-run'
  // Ignore late clipboard replies and PNG callbacks when a different preview
  // is active. Already completed copies belong to the user and can't be revoked.
  const begin = () => {
    const id = ++request.current
    setFeedback(null)
    return () => request.current === id
  }
  useLayoutEffect(() => {
    setFeedback(null)
    return () => {
      request.current++
    }
  }, [link])
  useEffect(() => {
    if (feedback && !feedback.manual) {
      const timer = setTimeout(
        () => setFeedback((active) => (active === feedback ? null : active)),
        4500,
      )
      return () => clearTimeout(timer)
    }
  }, [feedback])
  const copy = async (value: string) => {
    const current = begin()
    try {
      await navigator.clipboard.writeText(value)
      if (current()) setFeedback({ message: t('Copied to clipboard', '已复制到剪贴板') })
    } catch {
      if (current())
        setFeedback({
          message: t('Select and copy the text below.', '请选中下方文字复制。'),
          manual: value,
        })
    }
  }
  const image = async (copyToClipboard: boolean) => {
    const current = begin()
    const canvas = canvasRef.current
    try {
      if (!canvas) throw Error('No preview')
      const png = previewPNG(canvas, current)
      if (copyToClipboard) {
        // Write during the click, before waiting for the PNG. A denied request
        // can reject before the browser even reads the ClipboardItem promise.
        void png.catch(() => {})
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
        if (current()) setFeedback({ message: t('Image copied', '图片已复制') })
      } else {
        const blob = await png
        if (current()) save(blob, name + '.png')
      }
    } catch {
      if (current())
        setFeedback({
          message: copyToClipboard
            ? t(
                'Image copy unavailable. Choose Save PNG instead.',
                '无法复制图片，请点「保存图片」。',
              )
            : t('Could not save the image. Try Copy link.', '图片保存失败，请试试复制链接。'),
        })
    }
  }
  const downloadJSON = (platform: boolean) => {
    begin()
    const body = platform ? JSON.stringify(toPlatform(row), null, 2) : receiptJSON(rows)
    try {
      save(
        new Blob([body], { type: 'application/json' }),
        (platform ? 'renderslip-v1' : name) + '.json',
      )
    } catch {
      setFeedback({
        message: t('Download unavailable. Copy the JSON below.', '暂时无法下载，请复制下方 JSON。'),
        manual: body,
      })
    }
  }
  const nativeShare = async () => {
    const current = begin()
    try {
      await navigator.share({ title: 'RenderSlip', url: link })
    } catch (err) {
      if (current() && !(err instanceof Error && err.name === 'AbortError'))
        setFeedback({
          message: t('Sharing unavailable. Try Copy link.', '系统分享不可用，请试试复制链接。'),
        })
    }
  }
  const hasDevice = input.some((r) => r.device !== 'hidden')
  return (
    <section class="share">
      <div class="card-preview">
        <Preview lang={l} canvas={canvasRef} stamp={link}>
          <Card rows={rows} lang={l} demo={demo} canvasRef={canvasRef} />
        </Preview>
        {site && (
          <div class="mobile-detail">
            {rows.map((item, i) => (
              <div key={i}>
                <div>
                  <strong>
                    {rows.length === 2 ? (i ? 'B · ' : 'A · ') : ''}
                    {modelLabel(item, l)}
                  </strong>
                  <b>{timing(item, l)}</b>
                </div>
                <span>{gpuLabel(item, l)}</span>
                <span>{setting(item, l)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div class="share-tools">
        {site && <h2>{t('Save or share', '保存与分享')}</h2>}
        {!demo && onHide && hasDevice && (
          <label class="choice">
            <input
              type="checkbox"
              checked={hide}
              onChange={(e) => {
                begin()
                onHide(e.currentTarget.checked)
              }}
            />
            {t('Hide device and memory', '隐藏设备和内存')}
          </label>
        )}
        {!site && (
          <p class="hint">
            {demo
              ? t('Example data. The QR code opens this demo.', '仅为演示，扫码也会打开示例。')
              : t(
                  'The QR code and link include all fields below. They contain no prompt, file name, seed or media.',
                  '二维码和链接包含下方全部字段，无提示词、文件名、种子或媒体。',
                )}
          </p>
        )}
        <div class="actions share-main">
          <button class="primary" onClick={() => copy(link)}>
            <Icon name="link" />
            {t('Copy link', '复制链接')}
          </button>
          <button onClick={() => image(false)}>
            <Icon name="download" />
            {t('Save PNG', '保存图片')}
          </button>
          <button class="soft" onClick={() => image(true)}>
            <Icon name="image" />
            {t('Copy image', '复制图片')}
          </button>
          <button
            class="soft"
            aria-label={t('Copy Markdown', '复制 Markdown')}
            title={t('Copy Markdown', '复制 Markdown')}
            onClick={() => copy(markdown(rows, l, demo))}
          >
            <Icon name="copy" />
            Markdown
          </button>
        </div>
        <details class="share-more">
          <summary>{t('More formats', '更多格式')}</summary>
          <div class="actions">
            <button class="soft" onClick={() => copy(clipboardText(rows, l, demo))}>
              <Icon name="copy" />
              {t('Copy text', '复制文案')}
            </button>
            {!demo && (
              <button class="soft" onClick={() => downloadJSON(false)}>
                <Icon name="code" />
                JSON
              </button>
            )}
            {typeof navigator.share === 'function' && (
              <button class="soft" onClick={nativeShare}>
                <Icon name="export" />
                {t('Share…', '系统分享')}
              </button>
            )}
          </div>
          {appURL && (
            <button class="soft offline" onClick={() => downloadJSON(true)}>
              <Icon name="download" size={15} />
              {t('Offline app JSON', '离线版专用 JSON')}
            </button>
          )}
        </details>
        <div class="announce" role="status" aria-atomic="true">
          {feedback?.message}
        </div>
        {feedback?.manual && (
          <textarea
            class="manual"
            aria-label={t('Copy manually', '手动复制')}
            readOnly
            spellcheck={false}
            value={feedback.manual}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
        {appURL && (
          <a class="link-button" {...external(appURL)}>
            {t('Open in RenderSlip', '在 RenderSlip 中打开')}
            <Icon name="external" size={15} />
          </a>
        )}
        {!appURL && !demo && !site && rows.length === 1 && isSample(row) && row.kind === 'video' && (
          <p class="hint">
            {row.family === 'wan' || row.family === 'wan21'
              ? t(
                  'For Wan, the main app supports 2.2. Check the model version before transferring.',
                  '主站的 Wan 系列仅支持 2.2。请先核对模型版本，当前票根可独立分享。',
                )
              : row.confirmed
                ? t(
                    'The main app needs a supported device, model, video size and duration. This receipt still works on its own.',
                    '主站需要支持的设备和模型、完整的画面尺寸和时长。此票根可独立分享。',
                  )
                : t(
                    'Check the output first to transfer a supported run to RenderSlip.',
                    '核对输出后，符合条件的记录可带入 RenderSlip 主站。',
                  )}
          </p>
        )}
        {children}
        {!site && (
          <>
            <details open>
              <summary>{t('Included fields', '分享内容')}</summary>
              <DataTable rows={rows} lang={l} />
            </details>
            <p class="hint">
              {t(
                'Anyone with the link can read these values. No automatic posting.',
                '拿到链接的人均可读取这些数值。不会自动投稿。',
              )}
            </p>
          </>
        )}
      </div>
    </section>
  )
}
