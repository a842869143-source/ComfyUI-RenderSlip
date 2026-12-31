import { render } from 'preact'
import { useState, useEffect, useMemo, useRef } from 'preact/hooks'
import { blank, decodeURL, project, redact, renderslip, shareURL } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { demoRows, tr } from './format.ts'
import { Share, external } from './Share.tsx'
import { Brand, Icon } from './icons.tsx'
import { Comparison, DataTable } from './Ticket.tsx'
import { ImportReceipt } from './Import.tsx'
import { SessionViewer } from './SessionViewer.tsx'
import { RepeatExample } from './RepeatExample.tsx'
import { exampleGroups, GroupLab } from './GroupLab.tsx'
import type { SessionFile } from './GroupLab.tsx'
import { decodeGroup } from './seriesLink.ts'
import { SaveReport } from './RunStrip.tsx'

// Same ten samples as the Groups demo plus the four non-sampling outcomes.
// A sample session never exposes an importable receipt or session.
const examples: Slip[] = [
  ...exampleGroups.slice(0, 3),
  { ...blank, status: 'cached', kind: 'video', family: 'wan', cached: 5 },
  ...exampleGroups.slice(3, 5),
  { ...blank, status: 'oom', family: 'wan', ms: 7230 },
  {
    ...blank,
    status: 'exported',
    kind: 'video',
    width: 832,
    height: 480,
    duration: 5.063,
    files: 1,
    ms: 13987,
  },
  ...exampleGroups.slice(5, 8),
  { ...blank, status: 'review', kind: 'video', family: 'wan', files: 2 },
  ...exampleGroups.slice(8),
]
type View = 'demo' | 'compare' | 'repeats' | 'groups' | 'session'
type Page = { view?: View; rows: Slip[] | null; batch?: SessionFile; shared?: boolean }
const demoPage = (view: View): Page => ({ view, rows: demoRows(view === 'compare') })
function pageState(): Page {
  const hash = location.hash
  const slug = hash.slice(1) || 'demo'
  if (
    slug === 'demo' ||
    slug === 'compare' ||
    slug === 'repeats' ||
    slug === 'groups' ||
    slug === 'session'
  )
    return demoPage(slug)
  const group = decodeGroup(hash)
  return group
    ? { rows: null, batch: { runs: group, group: true }, shared: true }
    : { rows: decodeURL(hash) }
}
function Viewer() {
  const preferred = new URLSearchParams(location.search).get('lang') || navigator.language
  const [lang, setLang] = useState<Lang>(preferred.startsWith('zh') ? 'zh' : 'en')
  const t = tr(lang)
  const zh = lang === 'zh'
  const [{ view, rows, batch, shared }, change] = useState<Page>(pageState)
  const demo = !!view,
    report = view === 'repeats',
    duel = view === 'groups',
    tour = view === 'session'
  const openFile = useRef<HTMLElement>(null)
  const dragLevel = useRef(0)
  const [dragging, drag] = useState(false)
  const isOffline = location.protocol === 'file:'
  const [dark, theme] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const [cmdType, setCmd] = useState<'cli' | 'git'>('cli')
  const [mode, open] = useState<'' | 'load' | 'compare'>('')
  const [hide, setHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const [cmdFallback, fallback] = useState(false)
  const install =
    cmdType === 'cli' ? 'comfy node install renderslip' : 'git clone ' + project + '.git'
  const filtered = useMemo(() => rows?.map((r) => redact(r, hide && !demo)), [rows, hide, demo])
  const pair = rows?.length === 2
  const localFile = (imported: Slip[]) => {
    const combined = mode === 'compare' && rows?.length === 1 ? [rows[0], imported[0]] : imported
    // An imported file stays in memory. Only an explicit share action creates a link for it.
    history.replaceState(null, '', location.pathname + '?lang=' + lang)
    change({ rows: combined })
    open('')
    if (mode !== 'compare') setHidden(false)
  }
  useEffect(() => {
    const update = () => {
      change(pageState())
      setHidden(false)
      open('')
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
    document.title = t('ComfyUI run receipts', 'ComfyUI 执行票根') + ' · RenderSlip'
  }, [lang])
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [copied])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document
      .querySelector('meta[name=theme-color]')
      ?.setAttribute('content', dark ? '#111b27' : '#edf2f4')
  }, [dark])
  // Only update an existing public receipt. Locally opened files stay out of the address bar.
  useEffect(() => {
    if (!demo && !batch && filtered && location.hash.startsWith('#v1=')) {
      const hash = new URL(shareURL(filtered, lang)).hash
      if (location.hash !== hash)
        history.replaceState(null, '', location.pathname + '?lang=' + lang + hash)
    }
  }, [filtered, demo, batch, lang])
  const copy = async (kind: 'cli' | 'git') => {
    setCmd(kind)
    fallback(false)
    setCopied(false)
    try {
      await navigator.clipboard.writeText(
        kind === 'cli' ? 'comfy node install renderslip' : 'git clone ' + project + '.git',
      )
      setCopied(true)
    } catch {
      fallback(true)
    }
  }
  const installURL = zh ? project + '/blob/main/README.zh-CN.md#install' : project + '#install'
  const swap = () => {
    if (rows) change({ rows: [...rows].reverse() })
  }
  const sessionFile = (runs: Slip[], group = false, peer?: Slip[]) => {
    history.replaceState(null, '', location.pathname + '?lang=' + lang)
    setHidden(false)
    change({ rows: null, batch: { runs, group, peer } })
    open('')
    window.scrollTo(0, 0)
  }
  const showDemo = (target: View = 'demo') => {
    history.replaceState(null, '', location.pathname + '?lang=' + lang + '#' + target)
    open('')
    setHidden(false)
    change(demoPage(target))
  }
  const loadFiles = () => {
    open('load')
    requestAnimationFrame(() => {
      openFile.current?.scrollIntoView({ block: 'nearest' })
      openFile.current
        ?.querySelector<HTMLButtonElement>('.import button')
        ?.focus({ preventScroll: true })
    })
  }
  return (
    <div
      class={'rs viewer ' + (dark ? 'dark' : 'light') + (dragging ? ' drop-visible' : '')}
      onDragEnter={(e) => {
        if (batch || mode === 'compare' || !e.dataTransfer?.types.includes('Files')) return
        e.preventDefault()
        dragLevel.current++
        drag(true)
        open('load')
      }}
      onDragLeave={() => {
        dragLevel.current = Math.max(0, dragLevel.current - 1)
        if (!dragLevel.current) drag(false)
      }}
      onDragOver={(e) => {
        if (e.dataTransfer?.types.includes('Files')) e.preventDefault()
      }}
      onDropCapture={(e) => {
        dragLevel.current = 0
        drag(false)
        if (e.dataTransfer?.types.includes('Files')) e.preventDefault()
      }}
      onDrop={(e) => {
        const el = openFile.current?.querySelector('form.import')
        if (el && e.dataTransfer && mode === 'load' && !el.contains(e.target as Node)) {
          e.preventDefault()
          e.stopPropagation()
          el.dispatchEvent(
            new DragEvent('drop', { dataTransfer: e.dataTransfer, bubbles: true, cancelable: true }),
          )
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && mode) open('')
      }}
    >
      <header class="site-nav">
        <a href={'?lang=' + lang} aria-label={t('RenderSlip home', 'RenderSlip 首页')}>
          <Brand />
        </a>
        <span class="site-host">{isOffline ? t('Offline viewer', '离线查看器') : 'ComfyUI'}</span>
        <nav>
          <button
            class="text-action theme"
            aria-label={dark ? t('Light theme', '浅色外观') : t('Dark theme', '深色外观')}
            title={dark ? t('Light theme', '浅色外观') : t('Dark theme', '深色外观')}
            onClick={() => theme((v) => !v)}
          >
            <Icon name={dark ? 'sun' : 'moon'} size={18} />
          </button>
          <button
            class="text-action"
            onClick={() => {
              setLang(zh ? 'en' : 'zh')
              history.replaceState(
                null,
                '',
                location.pathname + '?lang=' + (zh ? 'en' : 'zh') + location.hash,
              )
            }}
          >
            {zh ? 'English' : '中文'}
          </button>
          <a class="text-action" {...external(project)}>
            GitHub <Icon name="external" size={15} />
          </a>
        </nav>
      </header>
      <main>
        <section class="mast">
          <div>
            <div class="eyebrow">
              <i />
              {batch
                ? shared
                  ? t('Shared group · Self-reported', '复测分享 · 用户自报')
                  : t('Local file', '本地文件')
                : !rows
                  ? t('Link unavailable', '链接不可用')
                  : demo
                    ? t('Interactive demo · Sample data', '交互演示 · 示例数据')
                    : t('Self-reported · viewed locally', '用户自报 · 浏览器本地解析')}
            </div>
            <h1>
              {batch
                ? shared
                  ? t('Repeat runs', '同条件复测')
                  : t('Review a session', '查看整组记录')
                : tour
                  ? t('Run timeline', '运行时间线')
                  : duel
                    ? t('Compare repeat groups', '两组复测，逐次对比')
                    : report
                      ? t('Repeat runs', '同条件复测')
                      : !rows
                        ? t('Invalid receipt', '票根链接无效')
                        : pair
                          ? t('Two runs, side by side', '两次执行，逐项对比')
                          : t('ComfyUI run receipt', 'ComfyUI 执行票根')}
            </h1>
          </div>
          {rows && !batch && (
            <div class="view-tools">
              {demo ? (
                <div class="switcher" role="group" aria-label={t('Sample views', '示例视图')}>
                  <button aria-pressed={view === 'demo'} onClick={() => showDemo()}>
                    <Icon name="timer" size={16} />
                    {t('One run', '单次')}
                  </button>
                  <button aria-pressed={pair} onClick={() => showDemo('compare')}>
                    <Icon name="compare" size={16} />
                    {t('Compare', '对比')}
                  </button>
                  <button aria-pressed={report} onClick={() => showDemo('repeats')}>
                    <Icon name="chart" size={16} />
                    {t('Repeats', '复测')}
                  </button>
                  <button aria-pressed={duel} onClick={() => showDemo('groups')}>
                    <Icon name="groups" size={16} />
                    {t('Groups', '组间对比')}
                  </button>
                  <button aria-pressed={tour} onClick={() => showDemo('session')}>
                    <Icon name="list" size={16} />
                    {t('History', '历史')}
                  </button>
                </div>
              ) : pair ? (
                <button onClick={swap}>
                  <Icon name="swap" />
                  {t('Swap A and B', '交换 A 与 B')}
                </button>
              ) : (
                <button
                  aria-expanded={mode === 'compare'}
                  onClick={() => open(mode === 'compare' ? '' : 'compare')}
                >
                  <Icon name="compare" />
                  {t('Compare yours', '与我的记录对比')}
                </button>
              )}
              <button
                class="open"
                aria-expanded={mode === 'load'}
                onClick={() => (mode === 'load' ? open('') : loadFiles())}
              >
                <Icon name="checkFile" />
                {t('Open receipt', '打开票根')}
              </button>
            </div>
          )}
        </section>
        {batch && (
          <div class="batch-page">
            <SessionViewer
              lang={lang}
              runs={batch.runs}
              key={shared ? location.hash : 'local'}
              peer={batch.peer}
              startAt={batch.group ? 'repeats' : undefined}
              onClose={() => showDemo()}
            />
          </div>
        )}
        {!batch && !rows && (
          <section class="invalid">
            <p>
              {t(
                'The link is incomplete or uses an unsupported format. Ask for the original URL or open the exported JSON.',
                '链接不完整或格式不受支持。请索取原链接，或打开导出的 JSON。',
              )}
            </p>
            <button onClick={() => showDemo()}>{t('View a demo', '查看示例')}</button>
          </section>
        )}
        {!batch && (mode || !rows) && (
          <section class="file-panel" ref={openFile}>
            <h2>
              {mode === 'compare'
                ? t('Add your receipt as B', '添加你的票根作为 B')
                : t('Open a receipt locally', '在本地打开票根')}
            </h2>
            <ImportReceipt
              key={mode}
              lang={lang}
              single={mode === 'compare'}
              onRead={localFile}
              onJournal={sessionFile}
              onTwo={mode === 'compare' ? undefined : (runs, peer) => sessionFile(runs, false, peer)}
            />
          </section>
        )}
        {tour && (
          <div class="batch-page sample-timeline">
            <SessionViewer lang={lang} runs={examples} demo onClose={() => showDemo()} />
          </div>
        )}
        {!batch && report && <RepeatExample lang={lang} />}
        {!batch && duel && (
          <div class="compare-groups">
            <GroupLab
              rows={exampleGroups}
              lang={lang}
              demo
              guide={(masked) => (
                <aside class="guide">
                  <h2>{t('What do ten more steps cost?', '多跑 10 步，多花多久？')}</h2>
                  <p>
                    {t(
                      'Two sets of five sample runs use 20 and 30 steps. Compare every point on the same time scale, then inspect the settings that changed.',
                      '这里有两组示例，各 5 次，分别使用 20 步和 30 步。先在同一刻度看用时分布，再核对变化的参数。',
                    )}
                  </p>
                  <div class="guide-sample">
                    <h3>{t('Try it with your runs', '换成自己的记录')}</h3>
                    <p>
                      {t(
                        'Open two session files together, or open one session and add a group link. Runs stay separated by source.',
                        '一次打开两份整组 JSON，或打开一份记录后再加一条复测链接。两份数据分开统计。',
                      )}
                    </p>
                  </div>
                  <button class="full primary demo-upload" onClick={loadFiles}>
                    <Icon name="folder" />
                    {t('Compare two session files', '比较两份记录文件')}
                  </button>
                  <SaveReport rows={exampleGroups} lang={lang} hidden={masked} demo />
                  <p class="hint">
                    {t(
                      'Illustrative data. A difference does not establish a cause.',
                      '仅为演示数据，不能据此认定耗时变化的原因。',
                    )}
                  </p>
                </aside>
              )}
            />
          </div>
        )}
        {!batch && !tour && !report && !duel && rows && filtered && (
          <>
            <Share input={rows} lang={lang} demo={demo} hide={hide} onHide={setHidden} site>
              <p class="hint secure">
                <Icon name="shield" size={17} />
                {demo
                  ? t(
                      'These example values illustrate the layout. They are not GPU benchmarks.',
                      '示例数值仅为展示版式，不代表显卡实测成绩。',
                    )
                  : t(
                      'Anyone with the QR code or link can read the fields shown here. No prompt or media is attached.',
                      '有二维码或链接的人都能读取这些字段。票根不含提示词或媒体。',
                    )}
              </p>
              <section class="install">
                <h2>{t('Make your own', '记录你的下一次生成')}</h2>
                <p class="hint">
                  {t(
                    'Install the ComfyUI sidebar. Run an existing workflow and check the result before sharing.',
                    '安装 ComfyUI 侧栏，照常运行工作流。核对成片后即可分享。',
                  )}
                </p>
                <a class="link-button" {...external(installURL)}>
                  {t('Install for ComfyUI', '查看安装方法')}
                  <Icon name="external" />
                </a>
                <div class="install-tools">
                  <button
                    class="bare"
                    onClick={() => copy('cli')}
                    aria-label={t('Copy Comfy CLI command', '复制 Comfy CLI 命令')}
                  >
                    <Icon name={cmdType === 'cli' && copied ? 'check' : 'copy'} size={15} />
                    {cmdType === 'cli' && copied ? t('Copied', '已复制') : 'Comfy CLI'}
                  </button>
                  <button
                    class="bare"
                    onClick={() => copy('git')}
                    aria-label={t('Copy git clone command', '复制 git clone 命令')}
                  >
                    <Icon name={cmdType === 'git' && copied ? 'check' : 'code'} size={15} />
                    {cmdType === 'git' && copied ? t('Copied', '已复制') : 'Git clone'}
                  </button>
                  <a class="bare" {...external('https://registry.comfy.org/nodes/renderslip')}>
                    Registry
                    <Icon name="external" size={14} />
                  </a>
                </div>
                {cmdFallback && <code>{install}</code>}
              </section>
            </Share>
            <section class="readout">
              <div class="data-head">
                <h2>{pair ? t('What changed', '参数差异') : t('Run details', '执行详情')}</h2>
                {!demo && (
                  <button class="text-action" onClick={() => showDemo()}>
                    {t('Explore demo', '查看示例')}
                    <Icon name="next" size={14} />
                  </button>
                )}
              </div>
              {pair ? (
                <Comparison rows={filtered} lang={lang} />
              ) : (
                <DataTable rows={filtered} lang={lang} />
              )}
              <p class="hint">
                {t(
                  'Execution time runs from ComfyUI start to success. It includes loading and saving, but excludes queue wait. File checks and corrections are made locally by the author.',
                  '执行用时按 ComfyUI 从开始到成功的时间计算，含执行期间的加载与保存，不含排队。文件核对和修订由作者在本地完成。',
                )}
              </p>
            </section>
          </>
        )}
      </main>
      <footer>
        <span>RenderSlip · MIT</span>
        {!isOffline && (
          <a {...external(project + '/releases/latest/download/RenderSlip-Viewer.html')}>
            {t('Offline viewer', '离线查看器')}
            <Icon name="download" size={15} />
          </a>
        )}
        <a {...external(project + '/blob/main/docs/method.md')}>
          {t('Method & privacy', '方法与隐私')}
        </a>
        <a {...external(renderslip + '?lang=' + lang)}>
          {t('Video benchmarks', '视频实测库')}
          <Icon name="external" size={14} />
        </a>
      </footer>
    </div>
  )
}
render(<Viewer />, document.getElementById('root')!)
