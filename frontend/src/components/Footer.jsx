import { Link } from 'react-router-dom'
import { contact } from '../content'
import { LangToggle, goTo } from './Navbar'
import { useLang } from '../i18n'
export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  return (
    <footer className="relative z-10 bg-[#141414] text-paper"><div className="wrap py-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div><div dir="ltr" className="inline-block font-display text-lg font-semibold tracking-[0.18em]">COREHUB <span className="font-normal text-paper/60">ME</span></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">{f.description}</p>
          <div className="mt-5"><LangToggle dark /></div></div>
        <div><h4 className="mb-4 text-xs font-semibold tracking-wider">{f.exploreHeading}</h4><ul className="space-y-2.5 text-sm text-paper/70">{f.exploreLinks.map(([l, id]) => <li key={id}><a href={'/#' + id} onClick={e => { if (location.pathname === '/') { e.preventDefault(); goTo(id) } }} className="hover:text-paper">{l}</a></li>)}</ul></div>
        <div><h4 className="mb-4 text-xs font-semibold tracking-wider">{f.contactHeading}</h4><ul className="space-y-2.5 text-sm text-paper/70"><li><span dir="ltr" className="inline-block">{contact.phone}</span></li><li><a dir="ltr" className="inline-block" href={'mailto:' + contact.email}>{contact.email}</a></li><li>{f.hoursShort}</li><li>{t.contactSection.office}</li></ul></div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-sm text-paper/70"><span className="me-4 font-semibold text-paper">{f.marketsLabel}</span>{[...t.markets.items.map(m => m[0]), f.widerGcc].map(m => <span key={m} className="me-5 inline-block">{m}</span>)}</div>
      <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-paper/60 md:flex-row"><span>{f.copyright}</span>
        <span className="flex flex-wrap gap-5"><Link className="underline" to="/privacy">{f.privacy}</Link><Link className="underline" to="/terms">{f.terms}</Link><span>{f.socialPlaceholder}</span></span></div>
    </div></footer>
  )
}
