import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { contact } from '../content'
import { LangToggle, goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Footer() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const f = t.footer
  return (
    <footer className="relative z-10 border-t border-gold/40 bg-ink/90 text-paper">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <motion.div {...fadeInUp(0, prefersReducedMotion)}>
            <div dir="ltr" className="inline-block font-display text-lg font-semibold tracking-[0.18em] text-ivory">COREHUB <span className="font-semibold text-crimson">ME</span></div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper">{f.description}</p>
            <div className="mt-5"><LangToggle dark /></div>
          </motion.div>
          <motion.div {...fadeInUp(0.08, prefersReducedMotion)}>
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-gold">{f.exploreHeading}</h4>
            <ul className="space-y-2.5 text-sm text-paper">{f.exploreLinks.map(([l, id]) => <li key={id}><a href={'/#' + id} onClick={e => { if (location.pathname === '/') { e.preventDefault(); goTo(id) } }} className="transition-colors hover:text-gold">{l}</a></li>)}</ul>
          </motion.div>
          <motion.div {...fadeInUp(0.16, prefersReducedMotion)}>
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-gold">{f.contactHeading}</h4>
            <ul className="space-y-2.5 text-sm text-paper"><li><span dir="ltr" className="inline-block">{contact.phone}</span></li><li><a dir="ltr" className="inline-block transition-colors hover:text-gold" href={'mailto:' + contact.email}>{contact.email}</a></li><li>{f.hoursShort}</li><li>{t.contactSection.office}</li></ul>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.1, prefersReducedMotion)} className="mt-10 border-t border-gold/20 pt-6 text-sm text-paper">
          <span className="me-4 font-semibold text-gold">{f.marketsLabel}</span>{[...t.markets.items.map(m => m[0]), f.widerGcc].map(m => <span key={m} className="me-5 inline-block">{m}</span>)}
        </motion.div>
        <motion.div {...fadeInUp(0.15, prefersReducedMotion)} className="mt-6 flex flex-col justify-between gap-3 border-t border-gold/20 pt-6 text-xs text-paper md:flex-row">
          <span>{f.copyright}</span>
          <span className="flex flex-wrap gap-5"><Link className="underline transition-colors hover:text-gold" to="/privacy">{f.privacy}</Link><Link className="underline transition-colors hover:text-gold" to="/terms">{f.terms}</Link><span>{f.socialPlaceholder}</span></span>
        </motion.div>
      </div>
    </footer>
  )
}
