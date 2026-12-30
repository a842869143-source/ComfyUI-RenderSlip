import { render } from 'preact'
import { useState, useEffect, useMemo, useLayoutEffect, useRef } from 'preact/hooks'
import { decodeURL, project, redact, renderslip, shareURL } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { demoA, demoRows, tr } from './format.ts'
import { Share, external } from './Share.tsx'
import { Brand, Icon } from './icons.tsx'
import { Comparison, DataTable, Ticket } from './Ticket.tsx'
import { ImportReceipt } from './Import.tsx'

import { SessionViewer } from './SessionViewer.tsx'
import { GroupPreview } from './GroupShare.tsx'
import { Repeats } from './History.tsx'
import { entries } from './journal.ts'
import type { Entry } from './session.ts'

const examples = entries([261920, 264500, 251200, 273110, 268400].map((ms) => ({ ...demoA, ms })))
function RepeatExample({ lang: l }: { lang: Lang }) {
  const t = tr(l)
  const [picked, show] = useState<Entry[]>([])
  const result = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (picked.length && result.current) {
      result.current.focus({ preventScroll: true })
      result.current.scrollIntoView({ block: 'nearest' })
    }
  }, [picked])
  return (
    <div class="sample-report">
      <div class="report-column">
        <Repeats
          demo
          rows={examples}
          lang={l}
          onPair={(a, b) => show([a, b])}
          onSelect={(entry) => show([entry])}
        />
        {picked.length > 0 && (
          <div class="example-result" tabIndex={-1} ref={result}>
            <div class="list-legend">
              <strong>
                {picked.length === 2
                  ? t('First vs last', '首尾两次执行')
                  : t('Selected run', '所选记录')}
              </strong>
              <button class="mini" onClick={() => show([])}>
                {t('Close', '关闭')}
                <Icon name="close" size={15} />
              </button>
            </div>
            {picked.length === 1 && <Ticket row={picked[0].slip} demo lang={l} />}
            {picked.length === 2 && <Comparison rows={picked.map((e) => e.slip)} lang={l} />}
          </div>
        )}
      </div>
      <div class="guide">
        <h2>{t('How long does a run usually take?', '同样的设置，通常要跑多久？')}</h2>
        <p>
          {t(
            'These five sample runs have the same recorded settings. The median gives the middle time even when a run takes longer.',
            '这五条示例的记录条件一致。按用时排序后，取中间那次的用时作为中位数，较慢的记录也会保留。',
          )}
        </p>
        <ol>
          <li>
            {t('Run the same workflow with a different seed.', '用同一工作流，更换种子后再运行。')}
          </li>
          <li>
            {t(
              'Check the output size, steps and video length.',
              '核对输出尺寸、采样步数和成片时长。',
            )}
          </li>
          <li>
            {t(
              'Open Repeats in the sidebar, or open a session JSON here.',
              '在侧栏点击「复测」，或在本页打开整组 JSON。',
            )}
          </li>
        </ol>
        <GroupPreview members={examples} lang={l} hide={false} demo />
        <p class="hint">
          {t(
            'Example data only. No performance claim is made about the listed hardware.',
            '以上均为示例数据，不代表所列显卡的实际性能。',
          )}
        </p>
      </div>
    </div>
  )
}
function pageState() {
  const h = window.location.hash
  const demo = ['', '#demo', '#compare', '#repeats'].includes(h)
  return { demo, rows: demo ? demoRows(h === '#compare') : decodeURL(h), report: h === '#repeats' }
}
function Viewer() {
  const preferred = new URLSearchParams(location.search).get('lang') || navigator.language
  const [lang, setLang] = useState<Lang>(preferred.startsWith('zh') ? 'zh' : 'en')
  const t = tr(lang)
  const zh = lang === 'zh'
  const [{ demo, rows, report }, change] = useState(pageState)
  const [batch, setBatch] = useState<Slip[] | null>(null)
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
    setBatch(null)
    change({ demo: false, rows: combined, report: false })
    open('')
    if (mode !== 'compare') setHidden(false)
  }
  useEffect(() => {
    const update = () => {
      setBatch(null)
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
      ?.setAttribute('content', dark ? '#161b1e' : '#f3f4ef')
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
    if (rows) change({ rows: [...rows].reverse(), demo: false, report: false })
  }
  const showDemo = (pair = false, repeatMode = false) => {
    setBatch(null)
    history.replaceState(
      null,
      '',
      location.pathname + '?lang=' + lang + (repeatMode ? '#repeats' : pair ? '#compare' : '#demo'),
    )
    setHidden(false)
    open('')
    change({ rows: demoRows(pair), demo: true, report: repeatMode })
  }
  return (
    <div
      class={'rs viewer ' + (dark ? 'dark' : 'light')}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && mode) open('')
      }}
    >
      <header class="site-nav">
        <a href={'?lang=' + lang} aria-label={t('RenderSlip home', 'RenderSlip 首页')}>
          <Brand />
        </a>
        <span class="site-host">ComfyUI</span>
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
                ? t('Local file', '本地文件')
                : !rows
                  ? t('Link unavailable', '链接不可用')
                  : demo
                    ? t('Interactive demo · Sample data', '交互演示 · 示例数据')
                    : t('Self-reported · viewed locally', '用户自报 · 浏览器本地解析')}
            </div>
            <h1>
              {batch
                ? t('Review a session', '查看整组记录')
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
                <div class="switcher">
                  <button aria-pressed={!pair && !report} onClick={() => showDemo(false)}>
                    {t('One run', '单次')}
                  </button>
                  <button aria-pressed={pair} onClick={() => showDemo(true)}>
                    <Icon name="compare" size={16} />
                    {t('Compare', '对比')}
                  </button>
                  <button aria-pressed={report} onClick={() => showDemo(false, true)}>
                    <Icon name="chart" size={16} />
                    {t('Repeats', '复测')}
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
                onClick={() => open(mode === 'load' ? '' : 'load')}
              >
                <Icon name="checkFile" />
                {t('Open receipt', '打开票根')}
              </button>
            </div>
          )}
        </section>
        {batch && (
          <div class="batch-page">
            <SessionViewer lang={lang} runs={batch} onClose={() => showDemo()} />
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
          <section class="file-panel">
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
              onJournal={(runs) => {
                history.replaceState(null, '', location.pathname + '?lang=' + lang)
                setHidden(false)
                setBatch(runs)
                open('')
              }}
            />
          </section>
        )}
        {!batch && report && <RepeatExample lang={lang} />}
        {!batch && !report && rows && filtered && (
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
