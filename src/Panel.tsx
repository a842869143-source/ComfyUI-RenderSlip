import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import type { Session, Entry } from './session.ts'
import { keep } from './session.ts'
import type { Lang, Slip } from './records.ts'
import { canShare, isSample, modelLabel, project, result, timeText } from './records.ts'
import { demoA, demoB, setting, tr } from './format.ts'
import { Brand, Icon } from './icons.tsx'
import { Comparison, Evidence, Ribbon, Ticket } from './Ticket.tsx'
import { ImportReceipt } from './Import.tsx'
import { Check } from './Check.tsx'
import { csv } from './csv.ts'
import { Share, external, save as download } from './Share.tsx'

type Screen = 'archive' | 'runs' | 'settings' | 'choose' | 'compare' | 'check' | 'share'
function Archive({ session: s }: { session: Session }) {
  const t = tr(s.lang)
  // Keep the reviewed set stable if more jobs finish before export.
  const [snapshot] = useState(() => s.rows.map((r) => r.slip))
  const [only, setOnly] = useState(false)
  const [hide, setHide] = useState(s.hide)
  const rows = only ? snapshot.filter((r) => isSample(r) && r.confirmed) : snapshot
  const counts = new Map<string, number>()
  for (const row of rows) {
    const key = result(row, s.lang)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return (
    <div class="archive">
      <p class="hint">
        {t(
          'This snapshot includes the receipts in this tab when you opened export. New arrivals stay out.',
          '仅导出打开本页时的记录。之后完成的任务不会混入本次导出。',
        )}
      </p>
      <label class="choice">
        <input type="checkbox" checked={only} onChange={(e) => setOnly(e.currentTarget.checked)} />
        {t('Only checked sampling runs', '仅导出已核对的采样记录')}
      </label>
      <label class="choice">
        <input type="checkbox" checked={hide} onChange={(e) => setHide(e.currentTarget.checked)} />
        {t('Hide device and memory', '隐藏设备和内存')}
      </label>
      <ul>
        {Array.from(counts).map(([key, count]) => (
          <li key={key}>
            <span>{key}</span>
            <strong>{count}</strong>
          </li>
        ))}
      </ul>
      {!rows.length && (
        <p class="hint">
          {t('No checked runs yet. Check an output first.', '尚无符合条件的记录，请先核对输出。')}
        </p>
      )}
      <button
        class="primary full"
        disabled={!rows.length}
        onClick={() =>
          download(
            new Blob([csv(rows, hide)], { type: 'text/csv;charset=utf-8' }),
            'renderslip-runs.csv',
          )
        }
      >
        <Icon name="download" />
        {t('Save CSV', '保存 CSV')} · {rows.length}
      </button>
      <p class="hint">
        {t(
          'Oldest first. Sampling runs, processing and time to failure have separate columns in milliseconds. Cache hits and uncertain runs have no elapsed value.',
          '最早的记录在前。采样、处理和停止前用时分列，以毫秒计。复用缓存或证据不足的记录不填用时。',
        )}
      </p>
    </div>
  )
}
function Settings({ session: s }: { session: Session }) {
  const t = tr(s.lang)
  const [confirm, setConfirm] = useState(false)
  return (
    <section class="settings">
      <div class="setting-block">
        <h3>{t('Automatic capture', '自动采集')}</h3>
        <p class="hint">
          {t(
            'Listens for jobs started by this tab. Pausing drops unfinished events.',
            '只采集本标签页收到的执行任务。暂停会丢弃未完成的采集。',
          )}
        </p>
        <button class="full" onClick={() => s.pause()}>
          <Icon name={s.paused ? 'play' : 'pause'} />
          {s.paused ? t('Resume capture', '恢复采集') : t('Pause capture', '暂停采集')}
        </button>
      </div>
      <div class="setting-block">
        <h3>{t('Privacy', '隐私')}</h3>
        <p class="hint">
          {t(
            'Reads the completed job and device stats from your ComfyUI server. Prompts, filenames, workflow, seed and media stay out of receipts.',
            '仅向当前 ComfyUI 服务器读取已结束任务和设备信息。提示词、文件名、工作流、种子和媒体不写入票根。',
          )}
        </p>
        <label class="choice">
          <input
            type="checkbox"
            checked={s.hide}
            onChange={(e) => s.setHidden(e.currentTarget.checked)}
          />
          {t('Hide hardware when sharing', '分享时隐藏硬件信息')}
        </label>
      </div>
      <div class="setting-block">
        <h3>
          {t('This tab', '本标签页')} · {s.rows.length} / {keep}
        </h3>
        <p class="hint">
          {s.memoryOnly
            ? t(
                'Storage is unavailable. Refreshing will clear these results.',
                '存储不可用，刷新将丢失当前记录。',
              )
            : t(
                'Keeps the last 30 receipts in tab session storage. Clearing leaves ComfyUI history and files intact.',
                '标签页会话中最多保留 30 条。清空只影响插件记录，ComfyUI 历史和文件会保留。',
              )}
        </p>
        {!!s.rows.length &&
          (confirm ? (
            <div class="actions">
              <button onClick={() => setConfirm(false)}>{t('Cancel', '取消')}</button>
              <button
                class="danger"
                onClick={() => {
                  s.clear()
                  setConfirm(false)
                }}
              >
                {t('Clear all', '确认清空')}
              </button>
            </div>
          ) : (
            <button class="full" onClick={() => setConfirm(true)}>
              <Icon name="trash" />
              {t('Clear receipts', '清空票根')}
            </button>
          ))}
      </div>
      <a class="quiet-link" {...external(project)}>
        {t('Guide & source', '说明与源码')}
        <Icon name="external" size={14} />
      </a>
    </section>
  )
}
function RunList({
  rows,
  lang: l,
  current,
  select,
}: {
  rows: Entry[]
  lang: Lang
  current?: number
  select: (key: number) => void
}) {
  const t = tr(l)
  return (
    <ul class="runlist">
      {rows.map(({ key, slip: r }) => (
        <li key={key}>
          <button aria-current={key === current ? 'true' : undefined} onClick={() => select(key)}>
            <span class={'r-status ' + r.status} aria-hidden="true" />
            <span>
              <span class="r-line">
                <b>{modelLabel(r, l)}</b>
                <strong>{timeText(r, l)}</strong>
              </span>
              <span class="r-detail">
                {setting(r, l)}
                {r.status === 'exported' ? ' · ' + t('Export', '导出') : ''}
              </span>
            </span>
            <Icon name="next" size={14} />
          </button>
        </li>
      ))}
    </ul>
  )
}
function Empty({ session: s, example }: { session: Session; example: () => void }) {
  const t = tr(s.lang)
  return (
    <div class="empty">
      <article class="ticket">
        <div class="ticket-head">
          <Ribbon />
          <div class="ticket-kicker">{t('COMFYUI   /   RUN 01', 'COMFYUI   /   首次记录')}</div>
          <strong>
            {s.paused
              ? t('Capture paused', '采集已暂停')
              : s.count
                ? t('Run in progress', '正在执行')
                : t('Ready to record', '等待第一次运行')}
          </strong>
        </div>
        <div class="ticket-body">
          <p>
            {t(
              'Run a workflow with a Save Video or Save Image node. The receipt appears here when it finishes.',
              '运行带「保存视频」或「保存图像」的工作流。完成后，票根会出现在这里。',
            )}
          </p>
          <div class="tear" aria-hidden="true" />
          <div class="evidence">
            <span>
              <Icon name="shield" size={16} />
              {t('No uploads', '不自动上传')}
            </span>
            <span>{t('No new nodes', '无需接新节点')}</span>
          </div>
        </div>
      </article>
      {s.paused && (
        <button class="full primary" onClick={() => s.pause()}>
          <Icon name="play" />
          {t('Resume capture', '恢复采集')}
        </button>
      )}
      <button class="full" onClick={example}>
        <Icon name="compare" />
        {t('Explore a sample run', '体验示例与对比')}
      </button>
      <p class="hint">
        {t(
          'Keep this tab open. RenderSlip starts with the next run and does not scan past history.',
          '请保持此标签页打开。插件从下一次运行开始记录，不会扫描既有历史。',
        )}
      </p>
    </div>
  )
}
export function Panel({ session: s }: { session: Session }) {
  const [, tick] = useState(0)
  useEffect(() => s.subscribe(() => tick((n) => n + 1)), [s])
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [screen, go] = useState<Screen>('runs')
  const [selected, select] = useState<number | null>(null)
  const [other, against] = useState<number | null>(null)
  const [outside, setOutside] = useState<Slip | null>(null)
  const [demo, showDemo] = useState(false)
  const [remove, confirm] = useState(false)
  const [reverse, swap] = useState(false)
  const [dark, theme] = useState(true)
  const l = s.lang,
    t = tr(l)
  const cur = s.rows.find((e) => e.key === selected) ?? s.rows[0]
  const peer = s.rows.find((e) => e.key === other)
  const r = demo ? demoA : cur?.slip
  const pair =
    demo && other !== null
      ? [demoA, demoB]
      : !demo && outside && cur
        ? [outside, cur.slip]
        : !demo && cur && peer && cur.key !== peer.key
          ? [peer.slip, cur.slip]
          : []
  const compareRows = reverse ? [...pair].reverse() : pair
  const options = s.rows.filter((e) => e.key !== cur?.key && canShare(e.slip))
  const headings = {
    archive: t('Export runs', '导出记录'),
    runs: t('Receipts', '执行票根'),
    settings: t('Settings', '设置'),
    check: t('Check output', '核对输出'),
    choose: t('Choose run A', '选择基准 A'),
    compare: t('Compare runs', '对比两次执行'),
    share: t('Share preview', '分享预览'),
  }
  const home = screen === 'runs'
  const reset = (demoMode = false) => {
    against(null)
    setOutside(null)
    swap(false)
    confirm(false)
    showDemo(demoMode)
    go('runs')
  }
  const back = () => {
    if (screen === 'share' && pair.length === 2) go('compare')
    else {
      reset(demo)
      if (
        !demo &&
        selected !== null &&
        (s.rows[0]?.key === selected || !s.rows.some((x) => x.key === selected))
      )
        select(null)
    }
  }
  const open = (dest: Screen) => {
    if (cur && !demo && dest !== 'settings' && dest !== 'archive') select(cur.key)
    confirm(false)
    if (dest === 'choose' && demo) {
      against(0)
      go('compare')
    } else go(dest)
  }
  const first = useRef(true)
  useLayoutEffect(() => {
    if (
      !home &&
      screen !== 'settings' &&
      screen !== 'archive' &&
      !demo &&
      (!cur || selected !== cur.key || (other !== null && !peer))
    ) {
      reset(false)
      select(null)
    }
  }, [screen, cur?.key, selected, other, peer?.key, demo])
  useLayoutEffect(() => {
    const host = (root.current?.getRootNode() as ShadowRoot)?.host
    if (host) {
      host.scrollTop = 0
      if (host.getBoundingClientRect().top < 0)
        host.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    if (!first.current) title.current?.focus({ preventScroll: true })
    first.current = false
  }, [screen, selected, demo])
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
  const save = (next: Slip) => {
    if (cur) {
      s.update(cur.key, next)
      back()
    }
  }
  const shareRows = pair.length ? compareRows : r ? [r] : []
  return (
    <section
      ref={root}
      class={'rs ' + (dark ? 'dark' : 'light')}
      lang={l === 'zh' ? 'zh-CN' : 'en'}
      aria-label="RenderSlip"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && (!home || demo)) {
          e.stopPropagation()
          if (home) reset()
          else back()
        } else if ((e.target as Element)?.matches('input,select,textarea,button,summary'))
          e.stopPropagation()
      }}
    >
      <header class="panel-header">
        {!home && (
          <button class="square" aria-label={t('Back', '返回')} onClick={back}>
            <Icon name="back" size={20} />
          </button>
        )}
        <h2 tabIndex={-1} ref={title}>
          {home ? <Brand /> : headings[screen]}
        </h2>
        <button
          class="square lang"
          title={l === 'en' ? '切换到中文' : 'Switch to English'}
          aria-label={l === 'en' ? '切换到中文' : 'Switch to English'}
          onClick={() => s.toggleLanguage()}
        >
          {l === 'en' ? '中' : 'EN'}
        </button>
        {home && (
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
      {home && !demo && (
        <div class="capture-bar">
          <span role="status">
            <i class={s.paused ? 'off' : s.count ? 'busy' : ''} />
            {s.paused
              ? t('Paused', '采集已暂停')
              : s.count
                ? t('Capturing', '采集中') + ' · ' + s.count
                : t('Auto capture on', '自动采集已开启')}
          </span>
          <button
            class="mini"
            aria-label={s.paused ? t('Resume capture', '恢复采集') : t('Pause capture', '暂停采集')}
            onClick={() => s.pause()}
          >
            <Icon name={s.paused ? 'play' : 'pause'} size={14} />
            {s.paused ? t('Resume', '恢复') : t('Pause', '暂停')}
          </button>
        </div>
      )}
      {home && !r && <Empty session={s} example={() => reset(true)} />}
      {home && r && (
        <>
          {!demo && selected !== null && cur?.key !== s.rows[0]?.key && (
            <button class="recent" onClick={() => select(null)}>
              <Icon name="history" />
              {t('Back to latest', '回到最新一条')}
            </button>
          )}
          <Ticket row={r} lang={l} demo={demo} />
          {canShare(r) && (
            <div class="actions home-actions">
              <button class="primary" onClick={() => open('share')}>
                <Icon name="export" />
                {t('Share', '分享')}
              </button>
              <button onClick={() => open('choose')}>
                <Icon name="compare" />
                {t('Compare', '对比')}
              </button>
              {!demo && isSample(r) && r.files === 1 && (
                <button class="soft check-run" onClick={() => open('check')}>
                  <Icon name={r.confirmed ? 'check' : 'checkFile'} />
                  {r.confirmed ? t('Edit checks', '修改核对结果') : t('Check output', '核对输出')}
                </button>
              )}
            </div>
          )}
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
                  aria-label={t('Export runs to CSV', '导出记录为 CSV')}
                  onClick={() => open('archive')}
                >
                  <Icon name="download" size={14} />
                  CSV
                </button>
              </h3>
              <RunList
                rows={s.rows}
                lang={l}
                current={cur?.key}
                select={(key) => {
                  select(key === s.rows[0]?.key ? null : key)
                  confirm(false)
                }}
              />
              <div class="history-tools">
                {!remove ? (
                  <>
                    <button class="mini" onClick={() => reset(true)}>
                      {t('Try sample', '查看示例')}
                    </button>
                    <button class="mini" onClick={() => confirm(true)}>
                      <Icon name="trash" size={14} />
                      {t('Remove selected', '移除选中记录')}
                    </button>
                  </>
                ) : (
                  <>
                    <button class="mini" onClick={() => confirm(false)}>
                      {t('Cancel', '取消')}
                    </button>
                    <button
                      class="mini danger"
                      onClick={() => {
                        if (cur) s.remove(cur.key)
                        confirm(false)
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
      {screen === 'archive' && <Archive session={s} />}
      {screen === 'settings' && <Settings session={s} />}
      {screen === 'check' && r && <Check row={r} lang={l} onSave={save} />}
      {screen === 'choose' && r && (
        <>
          <p class="hint">
            {t(
              'Run B is the one you selected. Use a shared or local receipt for A.',
              '当前选中的是 B。你可以用收到的票根或本地记录作为 A。',
            )}
          </p>
          <ImportReceipt
            lang={l}
            single
            onRead={(rows) => {
              setOutside(rows[0])
              go('compare')
            }}
          />
          {!!options.length && <h3>{t('Or pick a local run', '或选择本地记录')}</h3>}
          <RunList
            rows={options}
            lang={l}
            select={(key) => {
              against(key)
              go('compare')
            }}
          />
        </>
      )}
      {screen === 'compare' && compareRows.length === 2 && (
        <>
          <div class="actions">
            <button class="primary" onClick={() => go('share')}>
              <Icon name="export" />
              {t('Share pair', '分享对比')}
            </button>
            {!demo && (
              <button onClick={() => swap(!reverse)}>
                <Icon name="swap" />
                {t('Swap', '交换')}
              </button>
            )}
          </div>
          {outside && (
            <p class="hint">
              {t('Imported run', '外部记录')} {reverse ? 'B' : 'A'} · {t('Self-reported', '用户自报')}
            </p>
          )}
          <Comparison rows={compareRows} lang={l} />
        </>
      )}
      {screen === 'share' && shareRows.length > 0 && (
        <Share input={shareRows} lang={l} demo={demo} hide={s.hide} onHide={(v) => s.setHidden(v)} />
      )}
      {home && (
        <div class="foot">
          <Icon name="lock" size={14} />
          {s.memoryOnly
            ? t('Memory only', '仅在内存中')
            : t('Stored in this tab', '仅保留在当前标签页')}
        </div>
      )}
    </section>
  )
}
