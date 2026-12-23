import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { contact } from '../content'
import { LangToggle, goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import { FinalLogoLight } from './BrandLogo'

export default function Footer() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const f = t.footer
  return (
    <footer className="relative z-10 border-t border-white/15 bg-ink text-light">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <motion.div {...fadeInUp(0, prefersReducedMotion)}>
            <div dir="ltr" className="inline-flex items-center">
              <FinalLogoLight className="h-10 md:h-11" alt="CoreHub ME" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-light/80">{f.description}</p>
            <div className="mt-5"><LangToggle dark /></div>
          </motion.div>
          <motion.div {...fadeInUp(0.08, prefersReducedMotion)}>
            <span aria-hidden="true" className="red-bar mb-2 block" />
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">{f.exploreHeading}</h4>
            <ul className="space-y-2.5 text-sm text-light/80">{f.exploreLinks.map(([l, id]) => <li key={id}><a href={'/#' + id} onClick={e => { if (location.pathname === '/') { e.preventDefault(); goTo(id) } }} className="transition-colors hover:text-white">{l}</a></li>)}</ul>
          </motion.div>
          <motion.div {...fadeInUp(0.16, prefersReducedMotion)}>
            <span aria-hidden="true" className="red-bar mb-2 block" />
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white">{f.contactHeading}</h4>
            <ul className="space-y-2.5 text-sm text-light/80"><li><span dir="ltr" className="inline-block">{contact.phone}</span></li><li><a dir="ltr" className="inline-block transition-colors hover:text-white" href={'mailto:' + contact.email}>{contact.email}</a></li><li>{f.hoursShort}</li><li>{t.contactSection.office}</li></ul>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.1, prefersReducedMotion)} className="mt-10 border-t border-white/15 pt-6 text-sm text-light/80">
          <span className="me-4 font-semibold text-white">{f.marketsLabel}</span>{[...t.markets.items.map(m => m[0]), f.widerGcc].map(m => <span key={m} className="me-5 inline-block">{m}</span>)}
        </motion.div>
        <motion.div {...fadeInUp(0.15, prefersReducedMotion)} className="mt-6 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-light/70 md:flex-row">
          <span>{f.copyright}</span>
          <span className="flex flex-wrap gap-5"><Link className="underline transition-colors hover:text-white" to="/privacy">{f.privacy}</Link><Link className="underline transition-colors hover:text-white" to="/terms">{f.terms}</Link><span>{f.socialPlaceholder}</span></span>
        </motion.div>
      </div>
    </footer>
  )
}
