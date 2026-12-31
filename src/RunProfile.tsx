import { useState } from 'preact/hooks'
import { tr } from './format.ts'
import { Icon } from './icons.tsx'
import { totals } from './profile.ts'
import type { Interval, Timing } from './profile.ts'
import { duration } from './records.ts'
import type { Lang } from './records.ts'

function stageName(stage: Interval['stage'], lang: Lang) {
  const t = tr(lang)
  return {
    load: t('Loading', '加载'),
    prepare: t('Inputs', '输入处理'),
    sample: t('Sampling', '采样'),
    decode: t('Decode & scale', '解码与缩放'),
    output: t('Output', '输出'),
    other: t('Other nodes', '其他节点'),
    overlap: t('Overlapping', '并行区间'),
    gap: t('Unassigned', '未归因'),
  }[stage]
}

function time(ms: number, lang: Lang) {
  return ms < 1000 ? ms + (lang === 'zh' ? ' 毫秒' : ' ms') : duration(ms, lang)
}

function share(ms: number, total: number) {
  const value = (100 * ms) / total
  return value < 1 ? '<1%' : value > 99 && value < 100 ? '>99%' : Math.round(value) + '%'
}

function Observed({
  timing,
  lang,
  groups,
  total,
}: {
  timing: Timing
  lang: Lang
  groups: Interval[]
  total: number
}) {
  const t = tr(lang)
  const [ordered, order] = useState(false)
  const [visible, more] = useState(10)
  const rows = ordered ? timing.intervals : groups
  const next = Math.min(10, rows.length - visible)
  const stage = t('By stage', '按阶段')
  const event = t('Time order', '按顺序')
  return (
    <section class="profile-observed" aria-label={t('Browser estimate', '浏览器估计')}>
      <h3>
        {t('Browser estimate', '浏览器估计')} <span>{time(total, lang)}</span>
      </h3>
      <div class="profile-switch" role="group" aria-label={t('Group intervals', '区间视图')}>
        <button type="button" aria-pressed={!ordered} onClick={() => order(false)}>
          {stage}
        </button>
        <button type="button" aria-pressed={ordered} onClick={() => order(true)}>
          {event}
        </button>
      </div>
      <div aria-hidden="true" class="profile-ruler">
        {rows.map(({ stage, ms }, i) => (
          <i
            key={i}
            data-phase={stage}
            style={{ width: (ms / total) * 100 + '%' }}
            title={stageName(stage, lang) + ' · ' + time(ms, lang)}
          />
        ))}
      </div>
      <ol class="profile-list" aria-label={ordered ? event : stage}>
        {rows.slice(0, visible).map(({ stage, ms }, i) => (
          <li key={i} data-phase={stage}>
            <span class="profile-stage">
              <i aria-hidden="true" />
              {ordered && <span class="profile-ndx">{i + 1}</span>}
              {stageName(stage, lang)}
            </span>
            <strong>{time(ms, lang)}</strong>
            <span class="profile-ratio">{share(ms, total)}</span>
            {!ordered && (
              <span class="profile-bar" aria-hidden="true">
                <i style={{ width: (ms / total) * 100 + '%' }} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {next > 0 && (
        <button type="button" class="profile-more" onClick={() => more((n) => n + next)}>
          {t('Show ' + next + ' more', '再显示 ' + next + ' 段')}
        </button>
      )}
      <p>
        {t(
          'Intervals use the active nodes reported to this tab. Network and tab delays can affect them. GPU time is unavailable.',
          '按此页收到的运行状态估计，受网络和页面延迟影响。无法据此计算 GPU 用时。',
        )}
      </p>
      {groups.some((i) => i.stage === 'gap' || i.stage === 'overlap') && (
        <p>
          {t(
            'Concurrent nodes share one interval. Gaps have no identified active node.',
            '多个节点同时运行只计一段。未归因表示没有明确的运行节点。',
          )}
        </p>
      )}
    </section>
  )
}

export function RunProfile({ profile, lang }: { profile: Timing | null; lang: Lang }) {
  if (!profile) return null
  const t = tr(lang)
  const { serverMs, queuedMs, beforeCacheMs, intervals, unavailable } = profile
  const groups = totals(intervals)
  const total = groups.reduce((n, row) => n + row.ms, 0)
  const largest = groups[0]
  const keyStat = largest
    ? stageName(largest.stage, lang) + ' ≈ ' + Math.round((100 * largest.ms) / total) + '%'
    : queuedMs !== null
      ? t('Queue ', '排队 ') + time(queuedMs, lang)
      : t('Server clock', '服务端计时')
  return (
    <details class="run-profile">
      <summary>
        <Icon name="timer" size={15} />
        <span>{t('Timing', '耗时明细')}</span>
        <span class="profile-key">{keyStat}</span>
      </summary>
      <section class="profile-server" aria-label={t('Server clock', '服务端计时')}>
        <h3>
          {t('Server clock', '服务端计时')} <span>{time(serverMs, lang)}</span>
        </h3>
        <dl>
          {beforeCacheMs !== null && (
            <>
              <div>
                <dt>{t('Until cache report', '开始到缓存确认')}</dt>
                <dd>{time(beforeCacheMs, lang)}</dd>
              </div>
              <div>
                <dt>{t('After cache report', '缓存确认到结束')}</dt>
                <dd>{time(serverMs - beforeCacheMs, lang)}</dd>
              </div>
            </>
          )}
          {queuedMs !== null && (
            <div class="profile-queue">
              <dt>{t('Queue wait · excluded', '排队等待（另计）')}</dt>
              <dd>{time(queuedMs, lang)}</dd>
            </div>
          )}
        </dl>
      </section>
      {!!total && <Observed timing={profile} lang={lang} groups={groups} total={total} />}
      {unavailable && (
        <p>
          {unavailable === 'lag'
            ? t(
                'Timing differs between the browser and server. The local estimate is hidden.',
                '浏览器与服务端的计时相差较大，已隐藏本地估计。',
              )
            : unavailable === 'limit'
              ? t(
                  'Too many state changes to show a complete trace.',
                  '节点状态切换过多，无法展示完整区间。',
                )
              : t('No usable running intervals were observed.', '未观察到可用的节点运行区间。')}
        </p>
      )}
      <p class="profile-private">
        <Icon name="lock" size={12} />
        {t('Cleared on reload. Excluded from exports.', '刷新后清除，不随票根导出。')}
      </p>
    </details>
  )
}
