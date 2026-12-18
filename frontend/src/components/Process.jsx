import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Process() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="partner" className="relative z-10 py-20 text-ivory md:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <motion.p {...fadeInUp(0, prefersReducedMotion)} className="mb-3 inline-flex items-center gap-2 text-sm text-gold">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            {t.process.eyebrow}
          </motion.p>
          <motion.h2 {...fadeInUp(0.08, prefersReducedMotion)} className="text-3xl text-ivory md:text-5xl">
            {t.process.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.16, prefersReducedMotion)} className="mt-4 max-w-md text-paper">
            {t.process.subtitle}
          </motion.p>
          <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map(([label], i) => (
              <motion.li
                key={label}
                {...fadeInUp(i * 0.08, prefersReducedMotion)}
                className="border-t border-gold/60 pt-3"
              >
                <span className="text-xs text-gold">{t.process.stepPrefix} {String(i + 1).padStart(2, '0')}</span>
                <p className="mt-1 text-sm text-ivory">{label}</p>
              </motion.li>
            ))}
          </ol>
          <motion.div {...fadeInUp(0.24, prefersReducedMotion)} className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" onClick={go('contact')} className="btn btn-crimson">{t.process.primaryCta}</a>
            <a href="#contact" onClick={go('contact')} className="btn border-gold/50 text-ivory hover:border-gold hover:bg-gold hover:text-ink">{t.process.secondaryCta}</a>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.18, prefersReducedMotion)} className="ph aspect-[4/3] border-gold/30 bg-burgundy/35 text-paper">
          {t.process.imageTitle}<br />{t.process.imageDesc}
        </motion.div>
      </div>
    </section>
  )
}
