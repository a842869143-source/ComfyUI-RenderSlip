import type { ComponentChildren } from 'preact'
import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { Duel } from './Duel.tsx'
import { ImportReceipt } from './Import.tsx'
import { Icon } from './icons.tsx'
import { demoA, tr } from './format.ts'
import { analyze } from './analysis.ts'
import type { Slip, Lang } from './records.ts'

export const exampleRuns = [261920, 264500, 251200, 273110, 268400].map((ms) => ({ ...demoA, ms }))
export const exampleGroups = [
  ...exampleRuns,
  ...[381400, 391730, 373500, 388230, 397950].map((ms) => ({ ...demoA, steps: 30, ms })),
]
export type SessionFile = { runs: Slip[]; peer?: Slip[]; group?: boolean }
export type SessionTab = 'runs' | 'repeats' | 'groups'

export function GroupLab({
  rows,
  lang,
  hidden = false,
  onMask,
  peer,
  onPeer,
  demo = false,
  guide,
}: {
  rows: readonly Slip[]
  lang: Lang
  hidden?: boolean
  onMask?: (value: boolean) => void
  peer?: readonly Slip[]
  onPeer?: (rows?: Slip[]) => void
  demo?: boolean
  guide?: (hidden: boolean) => ComponentChildren
}) {
  const t = tr(lang)
  const [opening, open] = useState(false)
  const [demoHidden, maskDemo] = useState(false)
  const [revision, reset] = useState(0)
  const target = useRef<HTMLDivElement>(null)
  const groups = analyze(rows).groups.length
  const paired = !!peer
  const ready = groups > 0 && (paired || groups > 1)
  useLayoutEffect(() => {
    if (!revision && !opening) return
    const el = target.current
    if (!el) return
    if (opening) el.querySelector<HTMLButtonElement>('.import button')?.focus({ preventScroll: true })
    else el.querySelector<HTMLElement>('.duel-mount')?.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'nearest' })
  }, [opening, revision])
  function update(list?: Slip[]) {
    onPeer?.(list)
    open(false)
    reset((n) => n + 1)
  }
  return (
    <div
      class={'group-lab' + (demo ? ' sample-lab' : '')}
      ref={target}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && opening) {
          e.stopPropagation()
          e.preventDefault()
          open(false)
        }
      }}
    >
      {!demo && groups > 0 && onPeer && (ready || opening) && (
        <div class="group-sources">
          <div class="sources-top">
            <strong>
              {paired ? t('Two sources', '两份记录') : t('Group comparison', '复测组对比')}
            </strong>
            <button class="mini" type="button" aria-expanded={opening} onClick={() => open(!opening)}>
              <Icon name={opening ? 'close' : 'folder'} size={15} />
              {opening
                ? t('Cancel', '取消')
                : paired
                  ? t('Replace file 2', '更换文件 2')
                  : t('Add a second session', '添加第二份记录')}
            </button>
          </div>
          {peer && (
            <div class="sources-meta">
              <span>
                {t('File 1', '文件 1')} · {rows.length}
                {t(' runs', ' 条')}
              </span>
              <span>
                {t('File 2', '文件 2')} · {peer.length}
                {t(' runs', ' 条')}
              </span>
              <button class="mini" onClick={() => update()}>
                {t('Close file 2', '关闭文件 2')}
              </button>
            </div>
          )}
          {opening && <ImportReceipt lang={lang} seriesOnly onJournal={(list) => update(list)} />}
        </div>
      )}
      {!ready && (
        <div class="group-suggest">
          <Icon name="groups" size={32} />
          <h3>
            {groups
              ? t('Compare with a second group', '和另一组复测比一比')
              : t('No repeat group yet', '还没有可对比的复测组')}
          </h3>
          <p class="hint">
            {groups
              ? t(
                  'Add another session or paste a group link. You can compare identical settings across files without mixing the measurements.',
                  '添加另一份整组 JSON 或粘贴复测链接。两份记录单独分组，设置相同也能比较。',
                )
              : t(
                  'Run twice with matching settings and a new seed. Save one output each time and keep the device in the session.',
                  '保持设置不变，更换种子跑两次。每次保存单个文件，导出记录时保留设备信息。',
                )}
          </p>
          {groups === 1 && onPeer && !opening && (
            <button onClick={() => open(true)}>
              <Icon name="compare" />
              {t('Choose file or link', '选择文件或链接')}
            </button>
          )}
        </div>
      )}
      {ready && (
        <div class="duel-mount" key={revision} tabIndex={-1}>
          <Duel
            rows={rows}
            lang={lang}
            peer={peer}
            hidden={onMask ? hidden : demoHidden}
            onPrivacy={onMask ?? maskDemo}
            demo={demo}
            guide={guide}
          />
        </div>
      )}
    </div>
  )
}
