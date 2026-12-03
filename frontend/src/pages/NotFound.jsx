import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
export default function NotFound() {
  const { t } = useLang()
  return <section className="flex min-h-[80vh] items-center pt-32"><SEO title={t.notFound.seoTitle} path="/404" /><div className="wrap"><p className="text-sm text-mute">{t.notFound.eyebrow}</p><h1 className="mt-2 text-5xl md:text-7xl">{t.notFound.title}</h1><p className="mt-4 text-mute">{t.notFound.body}</p><Link to="/" className="btn btn-dark mt-8">{t.notFound.cta}</Link></div></section>
}
