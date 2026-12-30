import { build } from 'esbuild'
import { packViewer } from './offline.mjs'
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises'
const shared = {
  bundle: true,
  format: 'esm',
  charset: 'utf8',
  target: 'es2022',
  jsx: 'automatic',
  jsxImportSource: 'preact',
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'text', '.svg': 'text' },
}
const version = JSON.parse(await readFile('package.json', 'utf8')).version
const banner =
  '/*! RenderSlip for ComfyUI v' +
  version +
  ' | MIT | Built from src/ | Preact and uqr licenses in NOTICE */'
const imports =
  "import { app } from '../../scripts/app.js'\nimport { api } from '../../scripts/api.js'"
await build({
  ...shared,
  entryPoints: ['src/extension.tsx'],
  outfile: 'web/renderslip.js',
  banner: { js: banner + '\n' + imports },
})
if (!process.argv.includes('--plugin')) {
  await mkdir('dist', { recursive: true })
  await copyFile('docs/media/registry-banner.png', 'dist/preview.png')
  // Some browsers re-request the favicon after replaceState(). Inline the small mark
  // so opening a private receipt after initial load triggers no HTTP requests.
  const html = await readFile('site/index.html', 'utf8')
  const icon = await readFile('site/icon.svg')
  await writeFile(
    'dist/index.html',
    html.replace('./icon.svg', 'data:image/svg+xml;base64,' + icon.toString('base64')),
  )
  await copyFile('site/icon.svg', 'dist/icon.svg')
  await Promise.all(['LICENSE', 'NOTICE'].map((file) => copyFile(file, 'dist/' + file + '.txt')))
  await build({
    ...shared,
    entryPoints: ['src/site.tsx'],
    outfile: 'dist/viewer.js',
    minify: true,
    banner: { js: banner },
  })
  await build({
    bundle: true,
    entryPoints: ['site/viewer.css'],
    outfile: 'dist/viewer.css',
    minify: true,
    charset: 'utf8',
    target: 'es2022',
  })
  await writeFile('dist/.nojekyll', '')
  await packViewer(version)
}
