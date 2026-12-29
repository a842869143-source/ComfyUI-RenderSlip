import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { once } from 'node:events'
import { pathToFileURL } from 'node:url'

const routes = new Map([
  ['/', 'dist/index.html'],
  ['/index.html', 'dist/index.html'],
  ['/viewer.js', 'dist/viewer.js'],
  ['/viewer.css', 'dist/viewer.css'],
  ['/icon.svg', 'dist/icon.svg'],
  ['/host', 'e2e/host.html'],
  ['/scripts/api.js', 'e2e/host-api.mjs'],
  ['/scripts/app.js', 'e2e/host-app.mjs'],
  ['/fixtures.mjs', 'tests/fixtures.mjs'],
  ['/extensions/ComfyUI-RenderSlip/renderslip.js', 'web/renderslip.js'],
])
const types = {
  '.html': 'text/html',
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
}
export async function serve(port = 0) {
  const server = createServer(async (req, res) => {
    const file = routes.get((req.url || '').split('?')[0])
    try {
      if (!file || req.method !== 'GET') throw Error('Unknown path')
      const body = await readFile(file)
      res.writeHead(200, {
        'content-type': types[extname(file)] + '; charset=utf-8',
        'cache-control': 'no-store',
      })
      res.end(body)
    } catch {
      res.writeHead(404)
      res.end()
    }
  })
  server.listen(port, '127.0.0.1')
  await once(server, 'listening')
  return { url: 'http://127.0.0.1:' + server.address().port, close: () => server.close() }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const service = await serve(48767)
  console.log(service.url)
}
