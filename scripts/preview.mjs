// Optional single-file local preview. Deploy dist/ from npm run build instead.
import { build } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
const result = await build({
  base: './',
  build: { write: false, modulePreload: false, rolldownOptions: { output: { codeSplitting: false } } },
})
const files = result.output
let html = files.find((f) => f.fileName === 'index.html').source
const js = files.find((f) => f.type === 'chunk').code
const css = files.find((f) => f.fileName.endsWith('.css')).source
html = html
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script></body>',
  )
for (const [filename, type] of Object.entries({
  'saira.woff2': 'font/woff2',
  'body.png': 'image/png',
  'wheel.png': 'image/png',
  'mark.svg': 'image/svg+xml',
  'drive.png': 'image/png',
  'rider.png': 'image/png',
})) {
  const uri = 'data:' + type + ';base64,' + readFileSync('public/' + filename).toString('base64')
  html = html
    .replaceAll('(' + filename + ')', '(' + uri + ')')
    .replaceAll('`/' + filename + '`', '`' + uri + '`')
    .replaceAll('./' + filename, uri)
    .replaceAll('"/' + filename + '"', '"' + uri + '"')
    .replaceAll('(/' + filename + ')', '(' + uri + ')')
}
writeFileSync('Driving-School.html', html)
