import { Link } from 'react-router-dom'
import { contact } from '../content'
import { LangToggle, goTo } from './Navbar'
import { useLang } from '../i18n'
export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  return (
    <footer className="relative z-10 border-t border-crimson/60 bg-ink text-paper"><div className="wrap py-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div><div dir="ltr" className="inline-block font-display text-lg font-semibold tracking-[0.18em] text-white">COREHUB <span className="font-semibold text-crimson">ME</span></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/75">{f.description}</p>
          <div className="mt-5"><LangToggle dark /></div></div>
        <div><h4 className="mb-4 text-xs font-semibold tracking-wider text-white">{f.exploreHeading}</h4><ul className="space-y-2.5 text-sm text-paper/75">{f.exploreLinks.map(([l, id]) => <li key={id}><a href={'/#' + id} onClick={e => { if (location.pathname === '/') { e.preventDefault(); goTo(id) } }} className="hover:text-white">{l}</a></li>)}</ul></div>
        <div><h4 className="mb-4 text-xs font-semibold tracking-wider text-white">{f.contactHeading}</h4><ul className="space-y-2.5 text-sm text-paper/75"><li><span dir="ltr" className="inline-block">{contact.phone}</span></li><li><a dir="ltr" className="inline-block hover:text-white" href={'mailto:' + contact.email}>{contact.email}</a></li><li>{f.hoursShort}</li><li>{t.contactSection.office}</li></ul></div>
      </div>
      <div className="mt-10 border-t border-paper/15 pt-6 text-sm text-paper/75"><span className="me-4 font-semibold text-white">{f.marketsLabel}</span>{[...t.markets.items.map(m => m[0]), f.widerGcc].map(m => <span key={m} className="me-5 inline-block">{m}</span>)}</div>
      <div className="mt-6 flex flex-col justify-between gap-3 border-t border-paper/15 pt-6 text-xs text-paper/65 md:flex-row"><span>{f.copyright}</span>
        <span className="flex flex-wrap gap-5"><Link className="underline hover:text-white" to="/privacy">{f.privacy}</Link><Link className="underline hover:text-white" to="/terms">{f.terms}</Link><span>{f.socialPlaceholder}</span></span></div>
    </div></footer>
  )
}
