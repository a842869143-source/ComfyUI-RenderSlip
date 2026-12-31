import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// A file:// viewer has no web server and cannot rely on sibling module requests.
// Keep the web build and the desktop copy byte-for-byte identical inside the tags.
export async function packViewer(version) {
  const load = async (name) => (await readFile('dist/' + name, 'utf8')).replaceAll('\r\n', '\n')
  const [html, script, css, license, notice] = await Promise.all(
    ['index.html', 'viewer.js', 'viewer.css', 'LICENSE.txt', 'NOTICE.txt'].map(load),
  )
  if (/<\/script/i.test(script) || /<\/style/i.test(css) || /--/.test(license + notice)) {
    throw Error('Unsafe closing delimiter in an offline resource')
  }
  const once = (source, match, replacement) => {
    if (source.split(match).length !== 2) throw Error('Unexpected viewer template near ' + match)
    // A bundle may contain dollar substitution patterns. Insert literal bytes.
    return source.replace(match, () => replacement)
  }
  const digest = (data, format) => createHash('sha256').update(data).digest(format)
  const csp = "script-src 'sha256-" + digest(script, 'base64') + "'"
  const head = once(html, "script-src 'self'", csp)
  const styled = once(
    head,
    '<link rel="stylesheet" href="./viewer.css" />',
    '<style>' + css + '</style>',
  )
  // The script includes its own HTML report template. Match only the outer document.
  const attribution =
    '<!--\nOffline viewer · RenderSlip ' + version + ' · MIT\n' + license + '\n' + notice + '\n-->\n'
  const credited = once(styled, '</html>', attribution + '</html>')
  const standalone = once(
    credited,
    '<script type="module" src="./viewer.js"></script>',
    '<script type="module">' + script + '</script>',
  )
  const name = 'RenderSlip-Viewer.html'
  await mkdir('release', { recursive: true })
  await writeFile('release/' + name, standalone)
  await writeFile('release/' + name + '.sha256', digest(standalone, 'hex') + '  ' + name + '\n')
}
