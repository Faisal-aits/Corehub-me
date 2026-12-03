import fs from 'fs'
import path from 'path'
import archiver from 'archiver'
const root = path.resolve(import.meta.dirname, '..'), dist = path.join(root, 'dist')
const htmlPath = path.join(dist, 'index.html')
let html = fs.readFileSync(htmlPath, 'utf8')
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
  const file = path.join(dist, href)
  const css = fs.readFileSync(file, 'utf8'); fs.unlinkSync(file)
  console.log('Inlined critical CSS:', href)
  return `<style>${css}</style>`
})
fs.writeFileSync(htmlPath, html)
const out = path.join(root, 'dist.zip')
if (fs.existsSync(out)) fs.unlinkSync(out)
const output = fs.createWriteStream(out), zip = archiver('zip', { zlib: { level: 9 } })
output.on('close', () => console.log(`dist.zip created (${(zip.pointer() / 1024).toFixed(0)} KB)`))
zip.on('error', e => { throw e }); zip.pipe(output)
zip.directory(dist, false)
await zip.finalize()
