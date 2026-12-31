import { useEffect, useRef, useState } from 'preact/hooks'
import { readShared, tr } from './format.ts'
import { entries } from './journal.ts'
import { RunList } from './History.tsx'
import { canGroup, readSeriesFile } from './seriesLink.ts'
import { canShare } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { Icon } from './icons.tsx'

export function ImportReceipt({
  lang: l,
  single = false,
  onJournal,
  onTwo,
  seriesOnly = false,
  onRead,
}: {
  lang: Lang
  single?: boolean
  onJournal?: (rows: Slip[], fromGroup?: boolean) => void
  onTwo?: (first: Slip[], second: Slip[]) => void
  seriesOnly?: boolean
  onRead?: (rows: Slip[]) => void
}) {
  const t = tr(l)
  const [error, announce] = useState<readonly [string, string] | null>(null)
  const message = (en: string, zh: string) => [en, zh] as const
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
    const batch = readSeriesFile(raw)
    if (seriesOnly && (!batch || !canGroup(batch))) {
      announce(
        message(
          'Use a group link or a session with at least two matching, sampled runs and visible hardware.',
          '请提供复测链接，或含至少两条同条件采样、保留硬件信息的整组 JSON。',
        ),
      )
      return
    }
    if (batch) {
      announce(null)
      if (paste.current) paste.current.value = ''
      if (onJournal && !single) onJournal(batch, !raw.trimStart().startsWith('{'))
      else {
        const available = batch.filter(canShare)
        if (available.length) setPick(available)
        else announce(message('No shareable runs in this file.', '文件中没有可用于对比的记录。'))
      }
      return
    }
    const rows = readShared(raw)
    if (!rows)
      announce(
        message(
          'Use a RenderSlip receipt link or capture JSON. Examples cannot be imported.',
          '请使用有效的分享链接或插件导出的 JSON，不支持导入示例。',
        ),
      )
    else if (single && rows.length !== 1)
      announce(message('Choose one run, not a comparison.', '请选单次记录，不能导入对比组。'))
    else {
      announce(null)
      if (paste.current) paste.current.value = ''
      onRead?.(rows)
    }
  }
  const read = async (files: File[]) => {
    setPick([])
    const id = ++generation.current
    if (!files.length || files.length > (onTwo ? 2 : 1)) {
      announce(
        onTwo
          ? message('Choose one file or two sessions.', '请选择一个文件或两份整组 JSON。')
          : message('Drop a single JSON file.', '每次请只拖入一个 JSON 文件。'),
      )
      return
    }
    try {
      if (files.some((file) => file.size > 16384)) {
        announce(
          message(
            'This file is too large. Choose a RenderSlip JSON under 16 KB.',
            '文件过大。请选择不超过 16 KB 的 RenderSlip JSON。',
          ),
        )
        return
      }
      const text = await Promise.all(files.map((file) => file.text()))
      if (id !== generation.current) return
      if (text.length === 2 && onTwo) {
        const a = readSeriesFile(text[0]),
          b = readSeriesFile(text[1])
        if (!a || !b || !canGroup(a) || !canGroup(b)) {
          announce(
            message(
              'Each session needs a repeat group with visible device information. Open one file to review unmatched runs.',
              '两份文件都需要可识别设备的复测组。可先单独打开一份文件，查看未分组原因。',
            ),
          )
          return
        }
        announce(null)
        if (paste.current) paste.current.value = ''
        onTwo(a, b)
      } else process(text[0])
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
        void read(Array.from(e.dataTransfer?.files || []))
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
        multiple={!!onTwo}
        onChange={(e) => {
          const files = Array.from(e.currentTarget.files || [])
          e.currentTarget.value = ''
          if (files.length) void read(files)
        }}
      />
      <button type="button" onClick={() => input.current?.click()}>
        <Icon name="checkFile" />
        {seriesOnly
          ? t('Choose a session JSON', '选择整组 JSON')
          : t('Open receipt JSON', '打开票根 JSON')}
      </button>
      <div class="paste">
        <input
          type="text"
          ref={paste}
          aria-label={
            seriesOnly
              ? t('Paste a group link', '粘贴复测链接')
              : t('Paste receipt link', '粘贴分享链接')
          }
          placeholder={
            seriesOnly
              ? t('Paste a group link', '粘贴复测链接')
              : t('Paste receipt link', '粘贴分享链接')
          }
          onInput={() => {
            generation.current++
            announce(null)
            setPick([])
          }}
          maxLength={16384}
          autoComplete="off"
          spellcheck={false}
        />
        <button type="submit">{t('Open', '打开')}</button>
      </div>
      <p class="hint">
        {seriesOnly
          ? t(
              'Drop a session JSON or paste a repeat link. Both stay local.',
              '也可拖入整组 JSON 或粘贴复测链接。只在本地解析。',
            )
          : onTwo
            ? t(
                'Drop a receipt here, or open two session files together to compare their groups. Files stay local.',
                '拖入票根，或一次选择两份整组 JSON 比较复测结果。文件只在本地解析。',
              )
            : t(
                'You can also drop a receipt or session JSON. No uploads.',
                '也可拖入票根或整组 JSON，文件不上传。',
              )}
      </p>
      {!!pick.length && (
        <div class="pick-run">
          <h3>{t('Choose one run from the file', '从文件中选一条记录')}</h3>
          <RunList lang={l} rows={entries(pick)} onSelect={(row) => onRead?.([row.slip])} />
        </div>
      )}
      <div class="announce" role="alert">
        {error && t(...error)}
      </div>
    </form>
  )
}
