import { useEffect } from 'react'
import { orgSchema } from '../utils/seoSchemas'
import { useLang } from '../i18n'
const base = 'https://corehubme.com'
function meta(key, name, val) {
  let el = document.head.querySelector(`meta[${key}="${name}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(key, name); document.head.appendChild(el) }
  el.setAttribute('content', val)
}
export default function SEO({ title, description = '', path = '/', schema = [] }) {
  const { t, lang } = useLang()
  useEffect(() => {
    const pageTitle = title ? `${title} | ${t.seo.brandSuffix}` : t.seo.siteTitle
    document.title = pageTitle
    meta('name', 'description', description); meta('property', 'og:title', pageTitle); meta('property', 'og:description', description)
    meta('property', 'og:url', base + path); meta('property', 'og:image', base + '/og-image.jpg'); meta('name', 'twitter:card', 'summary_large_image')
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = base + path
    const s = document.createElement('script'); s.type = 'application/ld+json'
    s.textContent = JSON.stringify([orgSchema, ...schema]); document.head.appendChild(s)
    return () => s.remove()
  }, [title, description, path, lang, t])
  return null
}
