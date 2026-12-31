import { render } from 'preact'
import type { ComfyAPI } from './collector.ts'
import { Session } from './session.ts'
import { Panel } from './Panel.tsx'
import common from './common.css'
import journalStyle from './journal.css'
import styles from './panel.css'
import batch from './batch.css'
import duel from './duel.css'
import profile from './profile.css'
import lab from './lab.css'

// The host imports are emitted at the top of the single extension bundle.
declare const api: ComfyAPI
declare const app: {
  ui?: { settings?: { getSettingValue: (key: string) => unknown } }
  registerExtension: (definition: { name: string; setup: () => void }) => void
  extensionManager: {
    registerSidebarTab: (tab: {
      id: string
      type: 'custom'
      title: string
      tooltip: string
      icon: string
      render: (el: HTMLElement) => void
      destroy: () => void
    }) => void
  }
}

function locale() {
  try {
    const pref = app.ui?.settings?.getSettingValue('Comfy.Locale')
    if (typeof pref === 'string' && /^(zh|en)/i.test(pref)) return pref
  } catch {
    /* use the browser locale */
  }
  return navigator.language || 'en'
}
function safeStorage() {
  try {
    return window.sessionStorage
  } catch {
    return undefined
  }
}
let session: Session | undefined
app.registerExtension({
  name: 'RenderSlip.Receipts',
  setup() {
    if (session) return
    const journal = new Session(api, locale(), safeStorage())
    session = journal
    let mount: HTMLElement | undefined, host: HTMLElement | undefined
    const destroy = () => {
      if (!mount) return
      render(null, mount)
      host?.remove()
      host = undefined
      mount = undefined
    }
    try {
      app.extensionManager.registerSidebarTab({
        id: 'renderslip',
        title: 'RenderSlip',
        tooltip: 'RenderSlip',
        icon: 'pi pi-ticket',
        type: 'custom',
        render(container) {
          destroy()
          const root = document.createElement('div')
          host = root
          root.dataset.renderslip = '1'
          root.style.cssText =
            'height:100%;min-height:0;width:100%;overflow:auto;overscroll-behavior:contain'
          const shadow = root.attachShadow({ mode: 'open' })
          const style = document.createElement('style')
          style.textContent = [common, journalStyle, styles, batch, duel, profile, lab].join('\n')
          mount = document.createElement('div')
          shadow.append(style, mount)
          container.append(root)
          render(<Panel session={journal} />, mount)
        },
        destroy,
      })
    } catch (error) {
      session = undefined
      journal.dispose()
      console.warn(
        '[RenderSlip] Sidebar unavailable. Update the ComfyUI frontend.',
        error instanceof Error ? error.name : '',
      )
    }
  },
})
