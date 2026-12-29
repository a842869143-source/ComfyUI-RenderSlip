import { useRef, useState } from 'preact/hooks'
import { readShared, tr } from './format.ts'
import type { Lang, Slip } from './records.ts'
import { Icon } from './icons.tsx'

export function ImportReceipt({
  lang: l,
  single = false,
  onRead,
}: {
  lang: Lang
  single?: boolean
  onRead: (rows: Slip[]) => void
}) {
  const t = tr(l)
  const [error, announce] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const paste = useRef<HTMLInputElement>(null)
  const process = (raw: string) => {
    const rows = readShared(raw)
    if (!rows)
      announce(
        t(
          'Use a RenderSlip receipt link or capture JSON. Examples cannot be imported.',
          '请使用有效的分享链接或插件导出的 JSON，不支持导入示例。',
        ),
      )
    else if (single && rows.length !== 1)
      announce(t('Choose one run, not a comparison.', '请选单次记录，不能导入对比组。'))
    else {
      announce('')
      if (paste.current) paste.current.value = ''
      onRead(rows)
    }
  }
  const read = async (file?: File) => {
    if (!file) return
    try {
      process(file.size <= 16384 ? await file.text() : '')
    } catch {
      process('')
    }
  }
  return (
    <form
      class="import"
      onSubmit={(e) => {
        e.preventDefault()
        process(paste.current?.value || '')
      }}
    >
      <input
        type="file"
        hidden
        ref={input}
        accept=".json,application/json"
        onChange={(e) => {
          const f = e.currentTarget.files?.[0]
          e.currentTarget.value = ''
          void read(f)
        }}
      />
      <button type="button" onClick={() => input.current?.click()}>
        <Icon name="checkFile" />
        {t('Open receipt JSON', '打开票根 JSON')}
      </button>
      <div class="paste">
        <input
          type="text"
          ref={paste}
          aria-label={t('Paste receipt link', '粘贴分享链接')}
          placeholder={t('Paste receipt link', '粘贴分享链接')}
          maxLength={16384}
          autoComplete="off"
          spellcheck={false}
        />
        <button type="submit">{t('Open', '打开')}</button>
      </div>
      <p class="hint">
        {t(
          'Read locally, without opening the URL or uploading any files.',
          '在本地解析，不访问所填网址，也不上传文件。',
        )}
      </p>
      <div class="announce" role="alert">
        {error}
      </div>
    </form>
  )
}
