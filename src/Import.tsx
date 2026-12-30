import { useEffect, useRef, useState } from 'preact/hooks'
import { readShared, tr } from './format.ts'
import { entries, readJournal } from './journal.ts'
import { RunList } from './History.tsx'
import { canShare } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { Icon } from './icons.tsx'

export function ImportReceipt({
  lang: l,
  single = false,
  onJournal,
  onRead,
}: {
  lang: Lang
  single?: boolean
  onJournal?: (rows: Slip[]) => void
  onRead: (rows: Slip[]) => void
}) {
  const t = tr(l)
  const [error, announce] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const paste = useRef<HTMLInputElement>(null)
  const [drag, dragging] = useState(false)
  const [pick, setPick] = useState<Slip[]>([])
  const generation = useRef(0)
  useEffect(
    () => () => {
      generation.current++
    },
    [],
  )
  const process = (raw: string) => {
    generation.current++
    setPick([])
    if (raw.trimStart().startsWith('{')) {
      const batch = readJournal(raw)
      if (batch) {
        announce('')
        if (paste.current) paste.current.value = ''
        if (onJournal && !single) onJournal(batch)
        else {
          const available = batch.filter(canShare)
          if (available.length) setPick(available)
          else announce(t('No shareable runs in this file.', '文件中没有可用于对比的记录。'))
        }
        return
      }
    }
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
    setPick([])
    const id = ++generation.current
    try {
      if (file.size > 16384) {
        announce(
          t(
            'This file is too large. Choose a RenderSlip JSON under 16 KB.',
            '文件过大。请选择不超过 16 KB 的 RenderSlip JSON。',
          ),
        )
        return
      }
      const text = await file.text()
      if (id === generation.current) process(text)
    } catch {
      if (id === generation.current) process('')
    }
  }
  return (
    <form
      class={'import' + (drag ? ' dragging' : '')}
      onDragOver={(e) => {
        if (e.dataTransfer?.types.includes('Files')) {
          e.preventDefault()
          e.stopPropagation()
          dragging(true)
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) dragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        e.stopPropagation()
        dragging(false)
        const files = e.dataTransfer?.files
        if (files?.length === 1) void read(files[0])
        else announce(t('Drop a single JSON file.', '每次请只拖入一个 JSON 文件。'))
      }}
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
          onInput={() => {
            generation.current++
            announce('')
            setPick([])
          }}
          maxLength={16384}
          autoComplete="off"
          spellcheck={false}
        />
        <button type="submit">{t('Open', '打开')}</button>
      </div>
      <p class="hint">
        {t(
          'Or drop a receipt or session JSON here. Read locally, without opening the link or uploading files.',
          '也可拖入票根或整组记录 JSON。在本地解析，不访问链接，不上传文件。',
        )}
      </p>
      {!!pick.length && (
        <div class="pick-run">
          <h3>{t('Choose one run from the file', '从文件中选一条记录')}</h3>
          <RunList lang={l} rows={entries(pick)} onSelect={(row) => onRead([row.slip])} />
        </div>
      )}
      <div class="announce" role="alert">
        {error}
      </div>
    </form>
  )
}
