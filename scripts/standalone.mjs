import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { resolve, extname, basename } from 'node:path'
const read = (path) => readFileSync(path, 'utf8')
function data(file) {
  const mime = {
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
  }[extname(file)]
  if (!mime) throw new Error('Ukendt filtype ' + file)
  return 'data:' + mime + ';base64,' + readFileSync(file).toString('base64')
}
const images = Object.fromEntries(
  readdirSync('dist/art')
    .filter((name) => name.endsWith('.webp'))
    .map((name) => [basename(name, '.webp'), data('dist/art/' + name)])
)
const html = read('dist/index.html')
const script = read('dist/' + html.match(/<script[^>]+src="([^"]+)"/)[1])
const css = read('dist/' + html.match(/rel="stylesheet"[^>]+href="([^"]+)"/)[1])
const style = css.replace(
  /url\(["']?([^)"']+)["']?\)/g,
  (_, name) => 'url("' + data(resolve('dist/assets', name)) + '")'
)
const license = read('dist/licenser.txt').replaceAll('--', '—')
const flat = html
  .replace(/<link[^>]*>/g, '')
  .replace(/<script[^>]+><\/script>/, '')
  .replace(
    '</head>',
    () =>
      '<link rel="icon" href="' + data('dist/art/icon.png') + '"><style>' + style + '</style></head>'
  )
  .replace(
    '</body>',
    () =>
      '<script>window.__royalArt=' +
      JSON.stringify(images) +
      '</script><script type="module">' +
      script.replace(/<\/script/gi, '<\\/script') +
      '</script><!--' +
      license +
      '--></body>'
  )
writeFileSync(process.argv[2] || 'Kongeraekken.html', flat)
