import SEO from '../components/SEO'
import { useLang } from '../i18n'
export default function Legal({ kind = 'privacy', path = '/privacy' }) {
  const { t } = useLang()
  const title = kind === 'terms' ? t.legal.termsTitle : t.legal.privacyTitle
  return <section className="min-h-[70vh] pt-36"><SEO title={title} path={path} /><div className="wrap"><h1 className="text-4xl md:text-6xl">{title}</h1><p className="mt-4 text-mute">{t.legal.placeholder}</p></div></section>
}
