import { job, stats } from '/fixtures.mjs'
const history = new Map()
export const api = Object.assign(new EventTarget(), {
  clientId: 'tab1',
  paths: [],
  async fetchApi(path, options) {
    if (options.method !== 'GET') throw Error('Unexpected write')
    this.paths.push(path)
    if (path === '/system_stats') return Response.json(stats)
    return Response.json(history.get(path) || {})
  },
})
let n = 0
window.fixture = {
  api,
  run(options = {}) {
    const workflow = job({ id: 'example-' + ++n, ...options })
    history.set('/history/' + workflow.signal.id, workflow.data)
    for (const [event, detail] of workflow.messages)
      api.dispatchEvent(new CustomEvent(event, { detail }))
  },
}
