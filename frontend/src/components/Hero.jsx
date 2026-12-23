import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import InsideOut from './InsideOut'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import heroImage from '../assets/hero-image.png'

export default function Hero() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="hero" className="relative z-10 min-h-[100dvh] bg-ink pt-28 text-white md:pt-36">
      <div className="wrap relative z-10 grid items-center gap-10 pb-20 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-28">
        <div>
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <span aria-hidden="true" className="red-bar mb-3 block" />
            <p className={`text-xs font-semibold text-light ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
              {t.hero.eyebrow}
            </p>
          </motion.div>
          <h1 className={`text-[2.1rem] text-white sm:text-4xl md:text-5xl lg:text-[3.6rem] ${isAr ? 'font-semibold leading-[1.24]' : 'font-light leading-[1.1]'}`}>
            {t.hero.lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                <InsideOut text={line} />
              </Fragment>
            ))}
          </h1>
          <motion.p {...fadeInUp(0.25, prefersReducedMotion)} className="mt-6 max-w-md text-sm leading-relaxed text-light/85 sm:text-base">
            {t.hero.lead}
          </motion.p>
          <motion.div {...fadeInUp(0.35, prefersReducedMotion)} className="mt-9 flex flex-wrap gap-3">
            <a href="#partner" onClick={go('partner')} className="btn btn-crimson">{t.hero.primaryCta}</a>
            <a href="#brands" onClick={go('brands')} className="btn btn-line-light">{t.hero.secondaryCta}</a>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="aspect-[4/3] w-full overflow-hidden border border-white/15 bg-ink">
          <img src={heroImage} alt={t.hero.imageAlt} className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}
