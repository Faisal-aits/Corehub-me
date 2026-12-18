import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Philosophy() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  return (
    <section id="why" className="relative z-10 bg-white py-20 text-ink md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <motion.h2 {...fadeInUp(0, prefersReducedMotion)} className="text-4xl text-ink md:text-5xl">
            {t.why.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-5 max-w-md text-mute">
            {t.why.subtitle}
          </motion.p>
          <motion.a {...fadeInUp(0.18, prefersReducedMotion)} href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-crimson mt-8">
            {t.why.cta}
          </motion.a>
        </div>
        <ol className="border-b border-line">
          {t.why.items.map(([title, desc], i) => (
            <motion.li key={title} {...fadeInUp(i * 0.06, prefersReducedMotion)} className="grid grid-cols-[2.5rem_1fr] border-t border-gold/50 py-5">
              <span className="text-xs font-semibold text-crimson">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-medium text-ink">{title}</h3>
                <p className="mt-1 text-sm text-mute">{desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
