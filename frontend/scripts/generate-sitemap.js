import fs from 'fs'
const base = 'https://corehubme.com'
const routes = ['/', '/privacy', '/terms']
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${base}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log('sitemap.xml generated')
