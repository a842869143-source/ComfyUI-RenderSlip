import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import type { Session, Entry } from './session.ts'
import { keep } from './session.ts'
import type { Slip } from './records.ts'
import { canShare, isSample, isTimed, modelLabel, timeText } from './records.ts'
import { demoA, demoB, tr } from './format.ts'
import { Brand, Icon } from './icons.tsx'
import { Comparison, Evidence, Ticket } from './Ticket.tsx'
import { ImportReceipt } from './Import.tsx'
import { Check } from './Check.tsx'
import { Share } from './Share.tsx'
import { Archive, CaptureBar, Empty, Settings } from './Controls.tsx'
import { History, Repeats, RunList } from './History.tsx'
import { SessionViewer } from './SessionViewer.tsx'
import { GroupLab, exampleGroups } from './GroupLab.tsx'
import { RunProfile } from './RunProfile.tsx'
import { RepeatExample } from './RepeatExample.tsx'
import { emptyQuery } from './journal.ts'

type Screen =
  'home' | 'archive' | 'settings' | 'choose' | 'compare' | 'check' | 'share' | 'file' | 'duel'
type Tab = 'runs' | 'history' | 'repeats'

export function Panel({ session: s }: { session: Session }) {
  const [, tick] = useState(0)
  useLayoutEffect(() => s.subscribe(() => tick((n) => n + 1)), [s])
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [screen, go] = useState<Screen>('home')
  const [tab, switchTab] = useState<Tab>('runs')
  const [selected, select] = useState<number | null>(null)
  const [query, setQuery] = useState(emptyQuery)
  // Details and export refer to the original snapshot, never a new arrival.
  const [snapshot, snap] = useState<Entry | null>(null)
  const [pair, setPair] = useState<Slip[]>([])
  const [outside, source] = useState<Slip | null>(null)
  const [archive, snapshotExport] = useState<Entry[]>([])
  const [file, loaded] = useState<{
    rows: Slip[]
    journal: boolean
    peer?: Slip[]
    group?: boolean
  } | null>(null)
  const [duelRows, hold] = useState<Slip[]>([])
  const [peer, setPeer] = useState<Slip[]>()
  const [sampleView, sampleTab] = useState<'run' | 'repeats' | 'groups'>('run')
  const [demo, showDemo] = useState(false)
  const [removing, confirm] = useState<number | null>(null)
  const [dark, theme] = useState(true)
  const l = s.lang,
    t = tr(l),
    home = screen === 'home'
  const cur = s.rows.find((e) => e.key === selected) ?? s.rows[0]
  const r = demo ? demoA : cur?.slip
  const base = s.rows.find((e) => e.key === s.baseline)
  const currentIsA = cur && base?.key === cur.key
  const anchored = !demo && base && !currentIsA ? base : null
  const options = s.rows.filter((e) => e.key !== snapshot?.key && canShare(e.slip))
  const headings = {
    archive: t('Export runs', '导出记录'),
    home: t('Receipts', '执行票根'),
    settings: t('Settings', '设置'),
    check: t('Check output', '核对输出'),
    choose: t('Choose run A', '选择基准 A'),
    compare: t('Compare runs', '对比两次执行'),
    share: t('Share preview', '分享预览'),
    file: t('Open locally', '在本地打开'),
    duel: t('Compare groups', '复测组对比'),
  }
  const changeTab = (next: Tab) => {
    switchTab(next)
    confirm(null)
  }
  const reset = (sample = false) => {
    snap(null)
    setPair([])
    loaded(null)
    if (!sample) sampleTab('run')
    hold([])
    setPeer(undefined)
    snapshotExport([])
    source(null)
    confirm(null)
    showDemo(sample)
    go('home')
    if (sample) changeTab('runs')
  }
  const back = () => {
    if (screen === 'share' && pair.length === 2) {
      go('compare')
      return
    }
    if (home && !demo && tab !== 'runs') {
      changeTab('runs')
      return
    }
    if (
      !demo &&
      selected !== null &&
      (s.rows[0]?.key === selected || !s.rows.some((e) => e.key === selected))
    )
      select(null)
    reset(!home && demo)
  }
  const focusRun = (entry: Entry) => {
    select(entry.key === s.rows[0]?.key ? null : entry.key)
    changeTab('runs')
    reset()
  }
  const compare = (a: Slip, b: Slip, imported = false) => {
    source(imported ? a : null)
    setPair([a, b])
    confirm(null)
    go('compare')
  }
  const open = (dest: Screen) => {
    confirm(null)
    if (cur && !demo && ['check', 'share', 'choose'].includes(dest)) {
      select(cur.key)
      snap(cur)
    }
    if (dest === 'choose' && demo) compare(demoA, demoB)
    else if (dest === 'choose' && anchored && cur) compare(anchored.slip, cur.slip)
    else go(dest)
  }
  const openFile = () => {
    loaded(null)
    open('file')
  }
  const exportRows = (rows: Entry[]) => {
    snapshotExport(rows)
    open('archive')
  }
  const first = useRef(true)
  useLayoutEffect(() => {
    const host = (root.current?.getRootNode() as ShadowRoot)?.host
    if (host) {
      host.scrollTop = 0
      if (host.getBoundingClientRect().top < 0)
        host.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    if (!first.current) title.current?.focus({ preventScroll: true })
    first.current = false
  }, [screen, selected, demo, tab, file, sampleView])
  useEffect(() => {
    const host = (root.current?.getRootNode() as ShadowRoot)?.host
    if (!host) return
    function update() {
      let el: Element | null = host.parentElement
      while (el) {
        const bg = getComputedStyle(el).backgroundColor
        const rgb = bg.match(/[\d.]+/g)?.map(Number)
        if (rgb?.length && rgb.length >= 3 && (rgb.length === 3 || rgb[3] > 0.65)) {
          theme(rgb[0] * 0.21 + rgb[1] * 0.72 + rgb[2] * 0.07 < 142)
          return
        }
        el = el.parentElement
      }
      theme(matchMedia('(prefers-color-scheme: dark)').matches)
    }
    update()
    const observer = new MutationObserver(update)
    for (const el of [document.documentElement, document.body])
      observer.observe(el, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
    return () => observer.disconnect()
  }, [])

  const shareRows = pair.length ? pair : demo ? [demoA] : snapshot ? [snapshot.slip] : []
  const currentVisible = !!snapshot && s.rows.some((e) => e.key === snapshot.key)
  return (
    <section
      ref={root}
      class={'rs panel ' + (dark ? 'dark' : 'light')}
      lang={l === 'zh' ? 'zh-CN' : 'en'}
      aria-label="RenderSlip"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !e.defaultPrevented) {
          if (removing !== null) {
            e.stopPropagation()
            confirm(null)
          } else if (!home || demo || tab !== 'runs') {
            e.stopPropagation()
            back()
          }
        } else if ((e.target as Element)?.matches('input,select,textarea,button,summary'))
          e.stopPropagation()
      }}
    >
      <header class="panel-header">
        {!home && (
          <button class="square" aria-label={t('Back', '返回')} onClick={back}>
            <Icon name="back" size={19} />
          </button>
        )}
        <h2 tabIndex={-1} ref={title}>
          {home ? <Brand /> : headings[screen]}
        </h2>
        <button
          class="square lang"
          lang={l === 'en' ? 'zh-CN' : 'en'}
          title={l === 'en' ? '切换到中文' : 'Switch to English'}
          aria-label={l === 'en' ? '切换到中文' : 'Switch to English'}
          onClick={() => s.toggleLanguage()}
        >
          {l === 'en' ? '中文' : 'English'}
        </button>
        {home && !demo && (
          <button
            class="square"
            aria-label={headings.settings}
            title={headings.settings}
            onClick={() => open('settings')}
          >
            <Icon name="settings" size={19} />
          </button>
        )}
      </header>
      {demo && (
        <div class="notice">
          <b>{t('Sample data', '演示数据')}</b>
          <button
            onClick={() => {
              select(null)
              reset()
            }}
          >
            {t('Exit sample', '退出示例')}
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
      {home && demo && (
        <div
          class="section-switch demo-switch"
          role="group"
          aria-label={t('Sample views', '演示视图')}
        >
          <button aria-pressed={sampleView === 'run'} onClick={() => sampleTab('run')}>
            {t('Run', '票根')}
          </button>
          <button aria-pressed={sampleView === 'repeats'} onClick={() => sampleTab('repeats')}>
            {t('Repeats', '复测')}
          </button>
          <button aria-pressed={sampleView === 'groups'} onClick={() => sampleTab('groups')}>
            {t('Groups', '组间对比')}
          </button>
        </div>
      )}
      {home && demo && sampleView === 'repeats' && <RepeatExample lang={l} compact />}
      {home && demo && sampleView === 'groups' && <GroupLab lang={l} rows={exampleGroups} demo />}
      {home && !demo && (
        <>
          {s.rows.length > 0 && (
            <div class="section-switch" role="group" aria-label={t('Run views', '记录视图')}>
              <button aria-pressed={tab === 'runs'} onClick={() => changeTab('runs')}>
                <Icon name="timer" size={15} />
                {t('Run', '票根')}
              </button>
              <button aria-pressed={tab === 'history'} onClick={() => changeTab('history')}>
                <Icon name="list" size={15} />
                {t('History', '历史')}
              </button>
              <button aria-pressed={tab === 'repeats'} onClick={() => changeTab('repeats')}>
                <Icon name="chart" size={15} />
                {t('Repeats', '复测')}
              </button>
            </div>
          )}
          <CaptureBar session={s} />
        </>
      )}
      {home && !r && <Empty session={s} example={() => reset(true)} onLoad={openFile} />}
      {home && !demo && r && tab === 'history' && (
        <>
          <History
            rows={s.rows}
            current={cur?.key}
            pinned={s.baseline}
            lang={l}
            query={query}
            change={setQuery}
            onSelect={focusRun}
            onExport={exportRows}
          />
          <button class="full soft file-open" onClick={openFile}>
            <Icon name="folder" />
            {t('Open receipt or session', '打开票根或整组记录')}
          </button>
        </>
      )}
      {home && !demo && r && tab === 'repeats' && (
        <Repeats
          rows={s.rows}
          lang={l}
          hide={s.hide}
          onMask={(v) => s.setHidden(v)}
          onSelect={focusRun}
          onDuel={() => {
            hold(s.rows.map((e) => e.slip))
            setPeer(undefined)
            open('duel')
          }}
          onPair={(a, b) => compare(a.slip, b.slip)}
          onExport={exportRows}
        />
      )}

      {screen === 'duel' && (
        <>
          <p class="hint frozen-note">
            {t(
              'Snapshot of the current session. Later runs stay out of the comparison.',
              '已固定当前记录，新完成的任务不会混入对比。',
            )}
          </p>
          <GroupLab
            rows={duelRows}
            peer={peer}
            onPeer={setPeer}
            hidden={s.hide}
            onMask={(v) => s.setHidden(v)}
            lang={l}
          />
        </>
      )}
      {home && r && tab === 'runs' && (!demo || sampleView === 'run') && (
        <>
          {!demo && selected !== null && cur?.key !== s.rows[0]?.key && (
            <button
              class="recent"
              onClick={() => {
                select(null)
                confirm(null)
              }}
            >
              <Icon name="history" />
              {t('Back to latest', '回到最新一条')}
            </button>
          )}
          <Ticket row={r} lang={l} demo={demo} />
          {canShare(r) && (
            <>
              <div class="actions home-actions">
                <button class="primary" onClick={() => open('share')}>
                  <Icon name="export" />
                  {t('Share', '分享')}
                </button>
                <button onClick={() => open('choose')}>
                  <Icon name="compare" />
                  {anchored ? t('Compare to A', '与 A 对比') : t('Compare', '对比')}
                </button>
              </div>
              {!demo && isTimed(r) && (
                <div class="run-tools">
                  {isSample(r) && r.files === 1 && (
                    <button class="mini" onClick={() => open('check')}>
                      <Icon name={r.confirmed ? 'check' : 'checkFile'} size={15} />
                      {r.confirmed ? t('Edit checks', '修改核对结果') : t('Check output', '核对输出')}
                    </button>
                  )}
                  <button
                    class="mini"
                    aria-pressed={!!currentIsA}
                    onClick={() => s.pin(currentIsA ? null : cur.key)}
                  >
                    <Icon name="pin" size={15} />
                    {currentIsA
                      ? t('Unpin A', '取消固定 A')
                      : anchored
                        ? t('Replace A', '替换基准 A')
                        : t('Pin as A', '设为基准 A')}
                  </button>
                </div>
              )}
            </>
          )}
          {anchored && (
            <div class="baseline-line">
              <button class="mini" onClick={() => focusRun(anchored)}>
                <Icon name="pin" size={14} />A · {modelLabel(anchored.slip, l)} ·{' '}
                {timeText(anchored.slip, l)}
              </button>
              <button
                class="mini"
                aria-label={t('Unpin baseline', '取消固定基准')}
                onClick={() => s.pin(null)}
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          )}
          {currentIsA && !demo && (
            <p class="pin-hint" role="status">
              {t(
                'Baseline saved. The next run can be compared in one click.',
                '已固定基准。跑完下一次即可一键对比。',
              )}
            </p>
          )}
          {!demo && cur && <RunProfile key={cur.key} lang={l} profile={s.profile(cur.key)} />}
          <Evidence row={r} lang={l} demo={demo} />
          {!demo && (
            <div class="history">
              <h3>
                <span>
                  {t('Recent runs', '最近运行')}{' '}
                  <small>
                    {s.rows.length} / {keep}
                  </small>
                </span>
                <button
                  class="mini"
                  onClick={() => exportRows(s.rows)}
                  aria-label={t('Export CSV / JSON', '导出 CSV / JSON')}
                  title={t('Export CSV or session JSON', '导出 CSV 或整组 JSON')}
                >
                  <Icon name="download" size={14} />
                  CSV / JSON
                </button>
              </h3>
              <RunList
                rows={s.rows.slice(0, 3)}
                current={cur?.key}
                pinned={s.baseline}
                lang={l}
                onSelect={focusRun}
              />
              {s.rows.length > 3 && (
                <button class="full soft" onClick={() => changeTab('history')}>
                  {t('View all runs', '查看全部记录')} ({s.rows.length})<Icon name="next" size={14} />
                </button>
              )}
              <div class="history-tools">
                {removing !== cur?.key ? (
                  <>
                    <button class="mini" onClick={() => reset(true)}>
                      {t('Try sample', '查看示例')}
                    </button>
                    <button
                      class="mini"
                      onClick={() => {
                        select(cur.key)
                        confirm(cur.key)
                      }}
                    >
                      <Icon name="trash" size={14} />
                      {t('Remove selected', '移除选中记录')}
                    </button>
                  </>
                ) : (
                  <>
                    <button class="mini" onClick={() => confirm(null)}>
                      {t('Cancel', '取消')}
                    </button>
                    <button
                      class="mini danger"
                      onClick={() => {
                        if (removing !== null) s.remove(removing)
                        confirm(null)
                        select(null)
                      }}
                    >
                      {t('Confirm removal', '确认移除')}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
      {screen === 'file' &&
        (file ? (
          <SessionViewer
            runs={file.rows}
            direct={!file.journal}
            peer={file.peer}
            startAt={file.group ? 'repeats' : undefined}
            lang={l}
            hide={s.hide}
            onClose={() => reset()}
          />
        ) : (
          <ImportReceipt
            lang={l}
            onRead={(rows) => loaded({ rows, journal: false })}
            onJournal={(rows, group) => loaded({ rows, group, journal: true })}
            onTwo={(rows, peer) => loaded({ rows, peer, journal: true })}
          />
        ))}
      {screen === 'archive' && <Archive session={s} input={archive} />}
      {screen === 'settings' && (
        <Settings
          session={s}
          onLoad={openFile}
          onClear={() => {
            setQuery(emptyQuery)
            select(null)
            changeTab('runs')
          }}
        />
      )}
      {screen === 'check' &&
        snapshot &&
        (currentVisible ? (
          <Check
            row={snapshot.slip}
            lang={l}
            onSave={(next) => {
              s.update(snapshot.key, next)
              back()
            }}
          />
        ) : (
          <p class="hint" role="alert">
            {t(
              'This run has left the 30-run history. Return to the latest receipt.',
              '这条记录已移出最近 30 条。请返回查看最新票根。',
            )}
          </p>
        ))}
      {screen === 'choose' && snapshot && (
        <>
          <div class="choose-current">
            <b>B</b>
            <span>{modelLabel(snapshot.slip, l)}</span>
            <strong>{timeText(snapshot.slip, l)}</strong>
          </div>
          <p class="hint">
            {t('Use a local or shared receipt as A.', '选择一条本地记录或导入票根作为基准 A。')}
          </p>
          {!!options.length && (
            <RunList
              rows={options}
              pinned={s.baseline}
              lang={l}
              onSelect={(entry) => compare(entry.slip, snapshot.slip)}
            />
          )}
          <ImportReceipt lang={l} single onRead={(rows) => compare(rows[0], snapshot.slip, true)} />
        </>
      )}
      {screen === 'compare' && pair.length === 2 && (
        <>
          <div class="actions">
            <button class="primary" onClick={() => go('share')}>
              <Icon name="export" />
              {t('Share pair', '分享对比')}
            </button>
            {!demo && (
              <button onClick={() => setPair([...pair].reverse())}>
                <Icon name="swap" />
                {t('Swap', '交换')}
              </button>
            )}
          </div>
          {outside && (
            <p class="hint">
              {t('Imported run', '外部记录')} {pair[0] === outside ? 'A' : 'B'} ·{' '}
              {t('Self-reported', '用户自报')}
            </p>
          )}
          <Comparison rows={pair} lang={l} />
          {snapshot && !demo && (
            <button
              class="full soft"
              onClick={() => {
                setPair([])
                source(null)
                go('choose')
              }}
            >
              {t('Choose another baseline', '更换对比基准')}
            </button>
          )}
        </>
      )}
      {screen === 'share' && shareRows.length > 0 && (
        <Share input={shareRows} lang={l} demo={demo} hide={s.hide} onHide={(v) => s.setHidden(v)} />
      )}
      {home && !demo && (
        <div class="foot">
          <Icon name="lock" size={13} />
          {s.memoryOnly
            ? t('Memory only', '仅在内存中')
            : t('Stored in this tab', '仅保留在当前标签页')}
        </div>
      )}
    </section>
  )
}
