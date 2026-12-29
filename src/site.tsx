import { render } from 'preact'
import { useState, useEffect, useMemo } from 'preact/hooks'
import { decodeURL, project, redact, renderslip } from './records.ts'
import type { Lang, Slip } from './records.ts'
import { demoRows, tr } from './format.ts'
import { Share, external } from './Share.tsx'
import { Brand, Icon } from './icons.tsx'
import { Comparison, DataTable } from './Ticket.tsx'
import { ImportReceipt } from './Import.tsx'

function pageState() {
  const h = window.location.hash
  const demo = ['', '#demo', '#compare'].includes(h)
  return { demo, rows: demo ? demoRows(h === '#compare') : decodeURL(h) }
}
function Viewer() {
  const preferred = new URLSearchParams(location.search).get('lang') || navigator.language
  const [lang, setLang] = useState<Lang>(preferred.startsWith('zh') ? 'zh' : 'en')
  const t = tr(lang)
  const zh = lang === 'zh'
  const [{ demo, rows }, change] = useState(pageState)
  const [mode, open] = useState<'' | 'load' | 'compare'>('')
  const [hide, setHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const [cmdFallback, fallback] = useState(false)
  const install = 'git clone ' + project + '.git'
  const filtered = useMemo(() => rows?.map((r) => redact(r, hide && !demo)), [rows, hide, demo])
  const pair = rows?.length === 2
  const localFile = (imported: Slip[]) => {
    const combined = mode === 'compare' && rows?.length === 1 ? [rows[0], imported[0]] : imported
    // An imported file stays in memory. Only an explicit share action creates a link for it.
    history.replaceState(null, '', location.pathname + '?lang=' + lang)
    change({ demo: false, rows: combined })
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
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(install)
      setCopied(true)
    } catch {
      fallback(true)
    }
  }
  const installURL = zh ? project + '/blob/main/README.zh-CN.md#install' : project + '#install'
  const swap = () => {
    if (rows) change({ rows: [...rows].reverse(), demo: false })
  }
  const showDemo = (pair = false) => {
    history.replaceState(
      null,
      '',
      location.pathname + '?lang=' + lang + (pair ? '#compare' : '#demo'),
    )
    setHidden(false)
    open('')
    change({ rows: demoRows(pair), demo: true })
  }
  return (
    <div class="rs viewer">
      <header class="site-nav">
        <a href={'?lang=' + lang} aria-label={t('RenderSlip home', 'RenderSlip 首页')}>
          <Brand />
        </a>
        <span class="site-host">ComfyUI</span>
        <nav>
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
              {!rows
                ? t('Link unavailable', '链接不可用')
                : demo
                  ? t('Interactive demo · sample data', '交互演示 · 示例数据')
                  : t('Self-reported · stored in this browser', '用户自报 · 浏览器本地解析')}
            </div>
            <h1>
              {!rows
                ? t('Invalid receipt', '票根链接无效')
                : pair
                  ? t('Two runs, side by side', '两次执行，逐项对比')
                  : t('ComfyUI run receipt', 'ComfyUI 执行票根')}
            </h1>
          </div>
          {rows && (
            <div class="view-tools">
              {demo ? (
                <div class="switcher">
                  <button aria-pressed={!pair} onClick={() => showDemo(false)}>
                    {t('One run', '单次')}
                  </button>
                  <button aria-pressed={pair} onClick={() => showDemo(true)}>
                    <Icon name="compare" size={16} />
                    {t('Compare', '对比')}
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
        {!rows && (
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
        {(mode || !rows) && (
          <section class="file-panel">
            <h2>
              {mode === 'compare'
                ? t('Add your receipt as B', '添加你的票根作为 B')
                : t('Open a receipt locally', '在本地打开票根')}
            </h2>
            <ImportReceipt key={mode} lang={lang} single={mode === 'compare'} onRead={localFile} />
          </section>
        )}
        {rows && filtered && (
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
                <button class="bare" onClick={copy}>
                  <Icon name={copied ? 'check' : 'code'} size={16} />
                  {copied
                    ? t('Command copied', '已复制命令')
                    : t('Copy git clone command', '复制 git clone 命令')}
                </button>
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
