export const app = {
  ui: {
    settings: { getSettingValue: () => new URLSearchParams(location.search).get('lang') || 'en' },
  },
  registerExtension: (e) => e.setup(),
  extensionManager: {
    registerSidebarTab(tab) {
      const mount = () => tab.render(document.querySelector('aside'))
      mount()
      window.reopen = () => {
        tab.destroy()
        mount()
      }
    },
  },
}
