import { analyze } from './analysis.ts'
import { limit } from './journal.ts'
import { clean, gpuLabel, isFailed, isTimed, modelLabel, redact, result } from './records.ts'
import type { Slip, Lang } from './records.ts'
import { inputLabel, originLabel, setting, tr } from './format.ts'
import { lane, laneTitle, lanes, seconds, summarize } from './overview.ts'

// The file has no active code, external references, input handlers, hidden raw
// journal or application state. Only allowlisted, printable fields leave here.
function esc(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function makeReport(input: readonly Slip[], lang: Lang, hide: boolean, demo = false) {
  if (input.length < 1 || input.length > limit) throw Error('Choose 1–30 receipts')
  const raw = input.map(clean)
  const rows = raw.map((r) => redact(r, hide))
  const t = tr(lang)
  const totals = summarize(rows)
  // Preserve the original groups before redaction. Never regroup unknown hardware.
  const stats = analyze(raw)
  const title = t('Session report', '运行报告')
  const badge = demo ? t('Sample data', '演示数据') : t('Self-reported', '用户自报')
  const sec = (ms: number) => seconds(ms, lang)
  const settings = (r: Slip) => {
    const fields = [
      modelLabel(r, lang),
      r.kind === 'video' ? inputLabel(r, lang) : r.kind === 'image' ? t('Image', '图片') : '',
      setting(r, lang),
    ]
    if (r.kind === 'video' && r.frames && r.duration) fields.push(r.frames + t(' frames', ' 帧'))
    if (r.kind === 'video' && r.fps) fields.push(r.fps + t(' fps', ' 帧/秒'))
    if (r.files > 1) fields.push(r.files + t(' files (whole batch)', ' 个文件（整批）'))
    if (!hide) {
      fields.push(gpuLabel(r, lang))
      if (r.ram) fields.push(t('RAM ', '内存 ') + r.ram + ' GB')
    }
    return esc(fields.filter((v) => v && v !== '—').join(' · '))
  }
  const counts = lanes
    .filter((k) => totals.counts[k])
    .map((k) => `<li><i class="${k}"></i>${laneTitle(k, lang)} <b>${totals.counts[k]}</b></li>`)
    .join('')
  const groups = stats.groups
    .map((g, i) => {
      const r = rows[g.indices[0]]
      const points = g.indices
        .slice()
        .reverse()
        .map((index) => {
          const sample = rows[index]
          const w = Math.max(1, Math.round((1000 * sample.ms) / g.slowestMs) / 10)
          return `<li><span>#${rows.length - index}</span><span class="track"><i style="width:${w}%"></i></span><b>${sec(sample.ms)}</b></li>`
        })
        .join('')
      const meta = [
        originLabel(r, lang),
        r.confirmed ? t('Output checked', '已核对输出') : '',
        r.samplers + t(' samplers', ' 个采样器'),
        r.cached + t(' cached nodes', ' 个缓存节点'),
      ]
        .filter(Boolean)
        .join(' · ')
      return `<section class="group">
    <header><h3>${t('Group', '组')} ${i + 1}</h3><span>${g.count} ${t('runs', '次')}</span></header>
    <p class="settings">${settings(r)}</p><p>${esc(meta)}</p>
    <div class="stats"><strong>${t('Median', '中位数')} ${sec(g.medianMs)}</strong><span>${t('Range', '范围')} ${sec(g.fastestMs)} – ${sec(g.slowestMs)}</span></div>
    <ol>${points}</ol>
    </section>`
    })
    .join('')
  const groupByIndex = new Map<number, number>()
  stats.groups.forEach((group, n) => group.indices.forEach((i) => groupByIndex.set(i, n + 1)))
  const lines = rows
    .slice()
    .reverse()
    .map((r, i) => {
      const group = groupByIndex.get(rows.length - 1 - i)
      const ms = isTimed(r)
        ? sec(r.ms)
        : isFailed(r) && r.ms
          ? t('Stopped at ', '停止于 ') + sec(r.ms)
          : '—'
      const provenance = [
        originLabel(r, lang),
        r.confirmed ? t('Checked', '已核对') : '',
        r.cached + t(' cached', ' 个缓存节点'),
        group ? t('Group ', '组 ') + group : '',
      ].filter(Boolean)
      return `<tr><td>${i + 1}</td><td><i class="${lane(r)}"></i>${esc(result(r, lang))}</td><td>${settings(r)}<small>${esc(provenance.join(' · '))}</small></td><td>${ms}</td></tr>`
    })
    .join('')
  const privacy = hide
    ? t(
        'Hardware hidden. Groups were formed before masking.',
        '设备和内存已隐藏，分组在隐藏之前完成。',
      )
    : t('Device labels reflect the recorded hardware.', '设备标签来自记录。')
  return `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>RenderSlip · ${title} · ${badge}</title><style>${sheet}</style></head><body>
<main>
<div class="cover"><header><b><i class="mark"></i>RenderSlip</b><span>ComfyUI &nbsp;/&nbsp; ${badge}</span></header>
<h1>${title}</h1>
<div class="sum"><div><span>${t('Total runs', '运行次数')}</span><strong>${rows.length}</strong></div>
<div><span>${t('Total sampling run time', '含采样任务总用时')}</span><strong>${totals.counts.sampled ? sec(totals.sampleMs) : '—'}</strong></div></div>
</div><ul>${counts}</ul>
<p>${t('Total time only adds runs with fresh sampling. Processing, cached, stopped and uncertain records are separate.', '仅累加实际发生采样的任务用时。仅处理、复用缓存、停止和待核对的记录单独列出。')}</p>
${groups ? `<h2>${t('Repeat groups', '同条件复测')}</h2><p>${t('Within each group, bars start at zero and end at the slowest observed time. Compare numbers across groups.', '每组从零开始，以本组最慢一次为满刻度。跨组请看数值。')}</p>${groups}` : `<p>${t('No matched repeat groups.', '没有满足条件的复测组。')}</p>`}
<h2>${t('Every run, oldest first', '逐条记录，从早到晚')}</h2>
<table><thead><tr><th>#</th><th>${t('Result', '状态')}</th><th>${t('Recorded settings', '记录条件')}</th><th>${t('Time', '用时')}</th></tr></thead><tbody>${lines}</tbody></table>
<footer>${privacy} ${t('Matching fields do not establish identical workflows. Times exclude queue wait and can include loading and saving.', '字段相同不代表工作流完全相同。计时不含排队，可能包含加载和保存。')}
${demo ? t('All numbers are illustrative.', '数值只作演示。') : ''}</footer></main></body></html>`
}
const sheet = `
*{box-sizing:border-box}
body{margin:0;background:#edf2f4;color:#152c38;font:15px/1.55 'Segoe UI',Arial,'Microsoft YaHei',sans-serif;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
main{max-width:930px;margin:4vw auto;background:white;padding:clamp(16px,5vw,62px);border-radius:18px}
.cover{padding:clamp(15px,4vw,38px);background:#122b38;color:#fff;border-radius:14px;border-bottom:4px solid #ff8147}
header,.stats,ul,.sum{display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap}
header,.stats{justify-content:space-between}
header>b{font-size:21px;letter-spacing:-.7px}header>span{font-size:13px}
h1{font-size:clamp(32px,6vw,52px);line-height:1.08;letter-spacing:-.045em;margin:.75em 0 .55em}
h2{font-size:22px;line-height:1.2;margin:34px 0 10px}h3,p{margin:0}
p,small,footer,.stats span{color:#485e6b;font-size:14px}small{display:block;font-size:12px;margin-top:3px}
ul{list-style:none;padding:0;margin:21px 0 12px;gap:8px 20px}
ul li{white-space:nowrap}ul b{margin-left:4px}
i{display:inline-block;background:#637b89;vertical-align:middle;width:9px;height:9px;border-radius:3px;margin:0 7px 2px 0}
.mark{height:19px;width:16px;background:#ff8147}.sampled{background:#0c786d}.exported{background:#446cb2}.stopped{background:#bc4027}.review{background:#b06d19}
.sum{gap:10px 40px}.sum strong{display:block;font-size:clamp(23px,4vw,34px);line-height:1.25}.sum span{color:#ccdae0;font-size:13px}
.group{margin:16px 0 0;border-top:2px solid #1b3949;padding:14px 0;break-inside:avoid}
.group header{font-size:14px;margin-bottom:5px}.settings{font-weight:600;color:#193643}
.stats{margin:14px 0}.stats strong{font-size:19px;color:#ac3b10}
ol{list-style:none;padding:0}ol li{display:grid;align-items:center;grid-template-columns:32px minmax(28px,1fr) minmax(79px,auto);gap:9px;font-size:13px;line-height:1.9}
.track,.track i{display:block;height:8px;background:#e6edf0;border-radius:2px;margin:0}.track i{background:#12796f}ol b{text-align:right}
table{width:100%;border-collapse:collapse;border-top:2px solid #152c38;margin:16px 0 0;font-size:14px;text-align:left}
td,th{padding:12px 7px;border-bottom:1px solid #d3dde3;vertical-align:top}tr{break-inside:avoid}
td:last-child,th:last-child{text-align:right;font-weight:600}td:first-child,th{color:#4d6370}
footer{border-top:1px dashed #9eb0bb;margin-top:24px;padding:20px 0 0}
@media(max-width:600px){main{margin:0;border-radius:0}header>span{font-size:12px}.sum{gap:12px 20px}
table,tbody{display:block}thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
tr{display:grid;grid-template-columns:21px 1fr 35%;gap:3px 7px;padding:11px 0;border-bottom:1px solid #d3dde3}td{padding:0;border:0}td:nth-child(3){grid-area:2/2/3/4}td:last-child{grid-area:1/3}}
@media print{body,main{margin:0;padding:0;background:white;font-size:11pt}.cover,.track,.track i,i{print-color-adjust:exact;-webkit-print-color-adjust:exact}.cover{border:2px solid #152c38}h2,h3{break-after:avoid}td,th{padding:6px}.group{break-inside:auto}ol li{break-inside:avoid}}
`
