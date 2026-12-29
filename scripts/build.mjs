import { build } from 'esbuild'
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
  await Promise.all(
    ['index.html', 'icon.svg'].map((file) => copyFile('site/' + file, 'dist/' + file)),
  )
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
}
