import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { entries } from './journal.ts'
import { tr } from './format.ts'
import { Repeats } from './History.tsx'
import { exampleRuns } from './GroupLab.tsx'
import { GroupPreview } from './GroupShare.tsx'
import { Icon } from './icons.tsx'
import { Comparison, Ticket } from './Ticket.tsx'
import type { Entry } from './session.ts'
import type { Lang } from './records.ts'

const examples = entries(exampleRuns)
export function RepeatExample({ lang: l, compact = false }: { lang: Lang; compact?: boolean }) {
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
      {!compact && (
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
      )}
    </div>
  )
}
