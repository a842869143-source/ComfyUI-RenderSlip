import { useLayoutEffect, useRef, useMemo, useState } from 'preact/hooks'
import type { SessionTab } from './GroupLab.tsx'
import { FileHistory } from './History.tsx'
import { entries } from './journal.ts'
import { Comparison, Evidence, Ticket } from './Ticket.tsx'
import { Share } from './Share.tsx'
import { tr } from './format.ts'
import { canShare, isTimed, modelLabel, timeText } from './records.ts'
import type { Slip, Lang } from './records.ts'
import type { Entry } from './session.ts'
import { Icon } from './icons.tsx'

// File contents never enter the live Session. In particular, opening a file
// cannot change which baseline the collector protects in its bounded history.
export function SessionViewer({
  runs,
  lang: l,
  onClose,
  hide = false,
  direct = false,
  demo = false,
  startAt,
  peer,
}: {
  runs: Slip[]
  lang: Lang
  onClose: () => void
  hide?: boolean
  direct?: boolean
  demo?: boolean
  startAt?: SessionTab
  peer?: Slip[]
}) {
  const t = tr(l)
  const rows = useMemo(() => entries(runs), [runs])
  const [picked, set] = useState<Entry[] | null>(direct ? rows : null)
  const [pin, choose] = useState<Entry | null>(null)
  const [sharing, share] = useState(false)
  const [hidden, mask] = useState(hide)
  const back = () => {
    if (sharing) share(false)
    else if (picked && !direct) set(null)
    else onClose()
  }
  const focus = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useLayoutEffect(() => {
    if (opened.current && focus.current) {
      focus.current.focus({ preventScroll: true })
      if (
        focus.current.getBoundingClientRect().top < 0 ||
        focus.current.getRootNode() instanceof ShadowRoot
      )
        focus.current.scrollIntoView({ block: 'start' })
    }
    opened.current = true
  }, [picked, sharing])
  const one = picked?.[0]
  return (
    <div
      class="session-view"
      ref={focus}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !e.defaultPrevented) {
          e.stopPropagation()
          back()
        }
      }}
    >
      {pin && !picked && (
        <div class="baseline-line">
          <span>
            <Icon name="pin" size={15} />A · {modelLabel(pin.slip, l)} · {timeText(pin.slip, l)}
          </span>
          <button
            class="mini"
            aria-label={t('Unpin baseline', '取消固定基准')}
            onClick={() => choose(null)}
          >
            <Icon name="close" size={15} />
          </button>
        </div>
      )}
      <FileHistory
        demo={demo}
        active={!picked}
        startAt={startAt}
        other={peer}
        pinned={pin?.key}
        hide={hidden}
        onMask={mask}
        rows={rows}
        lang={l}
        onOpen={(e) => set([e])}
        onPair={(a, b) => set([a, b])}
        onClose={onClose}
      />
      {picked && one && (
        <div class="file-detail">
          <div class="list-legend">
            <button class="mini" onClick={back}>
              <Icon name="back" size={16} />
              {sharing
                ? t('Back to details', '返回详情')
                : direct
                  ? t('Close file', '关闭文件')
                  : demo
                    ? t('All sample runs', '示例全部记录')
                    : t('All file records', '文件内全部记录')}
            </button>
            <span>{demo ? t('Sample data', '示例数据') : t('Imported', '外部记录')}</span>
          </div>
          {sharing ? (
            <Share input={picked.map((e) => e.slip)} lang={l} hide={hidden} onHide={mask} />
          ) : (
            <>
              {picked.length === 1 ? (
                <>
                  <Ticket row={one.slip} lang={l} demo={demo} />
                  <Evidence row={one.slip} lang={l} demo={demo} />
                </>
              ) : (
                <Comparison rows={picked.map((e) => e.slip)} lang={l} />
              )}
              <div class="actions">
                {!demo && picked.every((e) => canShare(e.slip)) && (
                  <button class="primary" onClick={() => share(true)}>
                    <Icon name="export" />
                    {t('Share', '分享')}
                  </button>
                )}
                {picked.length === 2 ? (
                  <button onClick={() => set([...picked].reverse())}>
                    <Icon name="swap" />
                    {t('Swap', '交换')}
                  </button>
                ) : (
                  <>
                    {!direct && isTimed(one.slip) && (
                      <button
                        onClick={() => {
                          choose(one)
                          set(null)
                        }}
                      >
                        <Icon name="pin" />
                        {t('Use as A', '设为基准 A')}
                      </button>
                    )}
                    {pin && pin !== one && canShare(one.slip) && (
                      <button onClick={() => set([pin, one])}>
                        <Icon name="compare" />
                        {t('Compare with A', '与基准 A 对比')}
                      </button>
                    )}
                  </>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
