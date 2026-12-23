import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Philosophy() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  return (
    <section id="why" className="relative z-10 bg-white py-24 text-ink md:py-32">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <span aria-hidden="true" className="red-bar mb-3 block" />
            <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
              {t.nav.items[4][0]}
            </p>
          </motion.div>
          <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="text-4xl text-ink md:text-5xl">
            {t.why.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.12, prefersReducedMotion)} className="mt-5 max-w-md text-mute">
            {t.why.subtitle}
          </motion.p>
          <motion.a {...fadeInUp(0.18, prefersReducedMotion)} href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-crimson mt-8">
            {t.why.cta}
          </motion.a>
        </div>
        <ol className="border-b border-black/15">
          {t.why.items.map(([title, desc], i) => (
            <motion.li key={title} {...fadeInUp(i * 0.06, prefersReducedMotion)} className="grid grid-cols-[2.5rem_1fr] border-t border-black/15 py-5">
              <span className="text-xs font-semibold text-crimson">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-mute">{desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
