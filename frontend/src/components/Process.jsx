import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Process() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="partner" className="relative z-10 bg-light py-24 text-ink md:py-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <span aria-hidden="true" className="red-bar mb-3 block" />
            <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
              {t.process.eyebrow}
            </p>
          </motion.div>
          <motion.h2 {...fadeInUp(0.08, prefersReducedMotion)} className="text-3xl text-ink md:text-5xl">
            {t.process.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.16, prefersReducedMotion)} className="mt-4 max-w-md text-mute">
            {t.process.subtitle}
          </motion.p>
          <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map(([label], i) => (
              <motion.li
                key={label}
                {...fadeInUp(i * 0.08, prefersReducedMotion)}
                className="border-t border-black/20 pt-3"
              >
                <span className="text-xs font-semibold text-crimson">{t.process.stepPrefix} {String(i + 1).padStart(2, '0')}</span>
                <p className="mt-1 text-sm text-ink">{label}</p>
              </motion.li>
            ))}
          </ol>
          <motion.div {...fadeInUp(0.24, prefersReducedMotion)} className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" onClick={go('contact')} className="btn btn-crimson">{t.process.primaryCta}</a>
            <a href="#contact" onClick={go('contact')} className="btn btn-line">{t.process.secondaryCta}</a>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.18, prefersReducedMotion)} className="ph aspect-[4/3] bg-white">
          {t.process.imageTitle}<br />{t.process.imageDesc}
        </motion.div>
      </div>
    </section>
  )
}
