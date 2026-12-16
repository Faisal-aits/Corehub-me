import { goTo } from './Navbar'
import { useLang } from '../i18n'
export default function Philosophy() {
  const { t } = useLang()
  return (
    <section id="why" className="relative z-10 bg-white py-20 md:py-28"><div className="wrap grid gap-12 md:grid-cols-2">
      <div><h2 className="text-4xl md:text-5xl">{t.why.title}</h2>
        <p className="mt-5 max-w-md text-mute">{t.why.subtitle}</p>
        <a href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-crimson mt-8">{t.why.cta}</a></div>
      <ol className="border-b border-line">{t.why.items.map(([title, desc], i) => <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-5"><span className="text-xs font-semibold text-crimson">{String(i + 1).padStart(2, '0')}</span><div><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm text-mute">{desc}</p></div></li>)}</ol>
    </div></section>
  )
}
