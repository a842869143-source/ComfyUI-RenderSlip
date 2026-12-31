import { useEffect, useState } from 'preact/hooks'
import { keep } from './session.ts'
import type { Entry, Session } from './session.ts'
import { isSample, project, result } from './records.ts'
import { tr } from './format.ts'
import { Icon } from './icons.tsx'
import { Ribbon } from './Ticket.tsx'
import { external, save as download } from './Share.tsx'
import { writeJournal } from './journal.ts'
import { SaveReport } from './RunStrip.tsx'
import { csv } from './csv.ts'
export function Archive({ session: s, input }: { session: Session; input: Entry[] }) {
  const t = tr(s.lang)
  // Keep the reviewed set stable if more jobs finish before export.
  const [snapshot] = useState(() => input.map((r) => r.slip))
  const [only, setOnly] = useState(false)
  const hide = s.hide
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
          'This selection is frozen. Runs that finish later will stay out.',
          '仅导出选定的记录。之后完成的任务不会混入。',
        )}
      </p>
      <label class="choice">
        <input type="checkbox" checked={only} onChange={(e) => setOnly(e.currentTarget.checked)} />
        {t('Only checked sampling runs', '仅导出已核对的采样记录')}
      </label>
      <label class="choice">
        <input
          type="checkbox"
          checked={hide}
          onChange={(e) => s.setHidden(e.currentTarget.checked)}
        />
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
      <button
        class="full backup"
        disabled={!rows.length}
        onClick={() =>
          download(
            new Blob([writeJournal(rows, hide)], { type: 'application/json' }),
            'renderslip-session.json',
          )
        }
      >
        <Icon name="folder" />
        {t('Save session JSON', '保存整组 JSON')}
      </button>
      <SaveReport rows={rows} lang={s.lang} hidden={hide} />
      <p class="hint">
        {t(
          'Reopen the session JSON in this sidebar or in the viewer. Hidden hardware cannot be restored or used to group repeats.',
          '整组 JSON 可在侧栏或查看页重新打开。隐藏的设备信息无法还原，也无法用于复测分组。',
        )}
      </p>
      <p class="hint">
        {t(
          'CSV is oldest first. Sampling runs, processing and time to failure have separate columns in milliseconds. Cache hits and uncertain runs have no elapsed value.',
          'CSV 按最早的记录在前排列。采样、处理和停止前用时分列，以毫秒计。复用缓存或证据不足的记录不填用时。',
        )}
      </p>
    </div>
  )
}
export function Settings({
  session: s,
  onLoad,
  onClear,
}: {
  session: Session
  onLoad: () => void
  onClear: () => void
}) {
  const t = tr(s.lang)
  const [deleting, setDeleting] = useState<Entry[] | null>(null)
  const confirm = deleting === s.rows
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
                'Up to 30 runs in this tab, including one pinned baseline. Clearing leaves ComfyUI history and files intact.',
                '最多保留 30 条，含一条可固定的基准。清空只影响插件记录，ComfyUI 历史和文件会保留。',
              )}
        </p>
        <button class="full" onClick={onLoad}>
          <Icon name="folder" />
          {t('Open receipt or session', '打开票根或整组记录')}
        </button>
        {!!s.rows.length &&
          (confirm ? (
            <div class="actions">
              <button onClick={() => setDeleting(null)}>{t('Cancel', '取消')}</button>
              <button
                class="danger"
                onClick={() => {
                  s.clear()
                  onClear()
                  setDeleting(null)
                }}
              >
                {t('Clear all', '确认清空')}
              </button>
            </div>
          ) : (
            <button class="full" onClick={() => setDeleting(s.rows)}>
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
export function Empty({
  session: s,
  example,
  onLoad,
}: {
  session: Session
  example: () => void
  onLoad: () => void
}) {
  const t = tr(s.lang)
  return (
    <div class="empty">
      <article class="ticket">
        <div class="ticket-head">
          <Ribbon />
          <div class="ticket-kicker">{t('First run', '首次记录')}</div>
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

      <button class="full primary" onClick={example}>
        <Icon name="compare" />
        {t('Explore a sample run', '体验示例与对比')}
      </button>
      <button class="full soft" onClick={onLoad}>
        <Icon name="folder" />
        {t('Open receipt or session', '打开票根或整组记录')}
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

function liveTime(ms: number) {
  const sec = Math.floor(ms / 1000)
  return [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60]
    .slice(sec >= 3600 ? 0 : 1)
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}
export function CaptureBar({ session: s }: { session: Session }) {
  const [, render] = useState(0)
  // Only the visible timer rerenders. Elapsed time is taken from a monotonic clock.
  useEffect(() => {
    if (!s.count) return
    const timer = setInterval(() => {
      if (!document.hidden) render((n) => n + 1)
    }, 350)
    return () => clearInterval(timer)
  }, [!!s.count])
  const t = tr(s.lang),
    info = s.live,
    running = info?.phase === 'running'
  return (
    <div class={'capture-state' + (info ? ' active' : '')}>
      <div class="capture-bar">
        <span role="status">
          <i class={s.paused ? 'off' : info ? 'busy' : ''} />
          {s.paused
            ? t('Paused', '采集已暂停')
            : info
              ? running
                ? t('Running', '执行中')
                : t('Checking output', '核对结果中')
              : t('Auto capture on', '自动采集已开启')}
          {s.count > 1 ? ' · ' + s.count : ''}
        </span>
        {info && (
          <span
            class="live-duration"
            role="timer"
            aria-label={t('Local timer', '本地计时')}
            title={t(
              'Live preview. Receipts use ComfyUI timestamps.',
              '本地计时仅供参考，票根以服务器计时为准。',
            )}
          >
            {liveTime(info.elapsedMs)}
          </span>
        )}
        <button
          class="mini"
          aria-label={s.paused ? t('Resume capture', '恢复采集') : t('Pause capture', '暂停采集')}
          onClick={() => s.pause()}
        >
          <Icon name={s.paused ? 'play' : 'pause'} size={13} />
          {s.paused ? t('Resume', '恢复') : t('Pause', '暂停')}
        </button>
      </div>
      {running && info.total > 0 && (
        <div class="node-progress">
          <div>
            <span>{t('Current node', '当前节点')}</span>
            <strong>
              {info.step} / {info.total}
            </strong>
          </div>
          <progress
            aria-label={t('Current node progress', '当前节点进度')}
            value={info.step}
            max={info.total}
          />
        </div>
      )}
    </div>
  )
}
