import { useRef, useState } from 'preact/hooks'
import { bounds, clean, families, tasks } from './records.ts'
import type { Slip, Lang } from './records.ts'
import { inspect } from './media.ts'
import { inputLabel, originLabel, tr } from './format.ts'
import { Icon } from './icons.tsx'
export function Check({
  row,
  lang: l,
  onSave,
}: {
  row: Slip
  lang: Lang
  onSave: (next: Slip) => void
}) {
  const t = tr(l)
  const [draft, set] = useState<Slip>({ ...row })
  const [pending, busy] = useState(false)
  const [message, announce] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  const clip = row.kind === 'video'
  const change = (diff: Partial<Slip>) => {
    const next = { ...draft, ...diff, confirmed: false }
    if ('duration' in diff) {
      next.frames = 0
      next.fps = 0
    }
    if ('duration' in diff || 'width' in diff || 'height' in diff) next.origin = 'edited'
    set(next)
    announce('')
  }
  const probe = async (file?: File) => {
    if (!file || pending) return
    busy(true)
    announce(t('Reading local metadata…', '正在读取本地信息…'))
    try {
      const next = await inspect(file, draft)
      set(next)
      announce(
        t('Read from file. Confirm it matches this run.', '已读取文件。请确认这就是该次任务的产物。'),
      )
    } catch {
      announce(
        t(
          'Browser could not read this format. Enter the values below.',
          '浏览器无法读取这个格式，请手动填写。',
        ),
      )
    } finally {
      busy(false)
    }
  }
  const numeric = (key: 'width' | 'height' | 'duration' | 'steps', name: string) => (
    <label>
      {name}
      <input
        type="number"
        inputMode={key === 'duration' ? 'decimal' : 'numeric'}
        value={draft[key] || ''}
        min={key === 'duration' ? 0.001 : 1}
        max={bounds[key]}
        step={key === 'duration' ? 0.001 : 1}
        placeholder="—"
        onInput={(e) => change({ [key]: e.currentTarget.valueAsNumber || 0 })}
      />
    </label>
  )
  const submit = () => {
    if (pending) return
    if (draft.confirmed && (!draft.width || !draft.height || (clip && !draft.duration))) {
      announce(
        t(
          'Add dimensions and, for video, length before marking the output checked.',
          '请补全尺寸和视频时长，再标记为已核对。',
        ),
      )
      return
    }
    try {
      onSave(clean(draft))
    } catch {
      announce(t('Check the number ranges.', '请检查数字范围。'))
    }
  }
  return (
    <form
      class="check"
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <p class="hint">
        {t(
          'Choose the saved output to read its dimensions' +
            (clip ? ' and duration' : '') +
            ' locally. Or enter them by hand.',
          '选择对应成片或图片，在浏览器中读取尺寸' + (clip ? '和时长' : '') + '。也可以手动填写。',
        )}
      </p>
      <input
        type="file"
        hidden
        ref={picker}
        accept={clip ? 'video/*' : 'image/png,image/jpeg,image/webp,image/avif,image/bmp'}
        onChange={(e) => {
          const f = e.currentTarget.files?.[0]
          e.currentTarget.value = ''
          void probe(f)
        }}
      />
      <button type="button" class="full" disabled={pending} onClick={() => picker.current?.click()}>
        <Icon name="checkFile" />
        {clip ? t('Read a local video', '读取本地成片') : t('Read a local image', '读取本地图片')}
      </button>
      <div class="announce" role="status">
        {message}
      </div>
      <fieldset disabled={pending}>
        <legend>{originLabel(draft, l)}</legend>
        <div class="number-grid">
          {numeric('width', t('Width (px)', '宽度 (px)'))}
          {numeric('height', t('Height (px)', '高度 (px)'))}
          {clip && numeric('duration', t('Length (s)', '时长 (秒)'))}
          {numeric('steps', t('Steps', '采样步数'))}
        </div>
        <label>
          {t('Model family', '模型系列')}
          <select
            value={draft.family}
            onChange={(e) => change({ family: e.currentTarget.value as Slip['family'] })}
          >
            {Object.entries(families).map(([id, name]) => (
              <option value={id} key={id}>
                {id === 'other'
                  ? t('Other or unknown', '其他或未知')
                  : id === 'wan'
                    ? t('Wan (version unknown)', 'Wan（版本未注明）')
                    : name}
              </option>
            ))}
          </select>
        </label>
        {clip && draft.family.startsWith('wan') && (
          <p class="hint">
            {t(
              'Check the Wan version. The main app accepts 2.2 only. Other versions can still be compared and shared here.',
              '请核对 Wan 版本。主站只接收 2.2。其他版本仍可在这里对比和分享。',
            )}
          </p>
        )}
        {clip && (
          <label>
            {t('Input', '输入方式')}
            <select
              value={draft.task}
              onChange={(e) => change({ task: e.currentTarget.value as Slip['task'] })}
            >
              {tasks.map((task) => (
                <option value={task} key={task}>
                  {inputLabel({ ...draft, task }, l)}
                </option>
              ))}
            </select>
          </label>
        )}
        <label class="choice">
          <input
            type="checkbox"
            checked={draft.confirmed}
            onChange={(e) => set({ ...draft, confirmed: e.currentTarget.checked })}
          />
          {clip
            ? t('I played the output and checked these values.', '我已播放成片并核对以上参数。')
            : t('I inspected the image and checked these values.', '我已查看图片并核对以上参数。')}
        </label>
        <button type="submit" class="primary full">
          <Icon name="check" />
          {t('Save to this tab', '保存核对结果')}
        </button>
      </fieldset>
      <p class="hint">
        {t(
          'Timing, device and cache evidence stay unchanged. Reading a file clears estimated frame count and FPS.',
          '计时、设备和缓存证据保持原样。读取文件后会移除推断的帧数和帧率。',
        )}
      </p>
    </form>
  )
}
