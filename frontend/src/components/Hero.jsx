import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import InsideOut from './InsideOut'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import heroImage from '../assets/hero-image.png'

function renderHeroLine(line, isLast, isAr) {
  if (!isLast) return <InsideOut text={line} />
  if (isAr) return <span className="text-gold" style={{ color: 'var(--gold)' }}><InsideOut text={line} /></span>
  const marker = 'Middle East.'
  const idx = line.indexOf(marker)
  if (idx === -1) return <span className="text-gold" style={{ color: 'var(--gold)' }}><InsideOut text={line} /></span>
  return (
    <>
      <InsideOut text={line.slice(0, idx)} />
      <span className="text-gold" style={{ color: 'var(--gold)' }}>
        <InsideOut text={marker} />
      </span>
    </>
  )
}

export default function Hero() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="hero" className="relative z-10 min-h-[100dvh] pt-24 text-ivory md:pt-32">
      <div className="wrap relative z-10 grid items-center gap-8 pb-14 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pb-20">
        <div>
          <motion.p {...fadeInUp(0, prefersReducedMotion)} style={{ color: 'var(--crimson)' }} className="mb-3 inline-flex items-center gap-2 text-xs text-crimson sm:text-sm">
            <span style={{ backgroundColor: 'var(--crimson)' }} className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
            {t.hero.eyebrow}
          </motion.p>
          <h1 className={`text-[2rem] font-medium text-ivory sm:text-4xl md:text-5xl lg:text-[3.5rem] ${isAr ? 'leading-[1.22]' : 'leading-[1.08]'}`}>
            {t.hero.lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {renderHeroLine(line, i === t.hero.lines.length - 1, isAr)}
              </Fragment>
            ))}
          </h1>
          <motion.p {...fadeInUp(0.25, prefersReducedMotion)} className="mt-5 max-w-md text-sm leading-relaxed text-paper sm:text-base">
            {t.hero.lead}
          </motion.p>
          <motion.div {...fadeInUp(0.35, prefersReducedMotion)} className="mt-8 flex flex-wrap gap-3">
            <a href="#partner" onClick={go('partner')} className="btn btn-crimson">{t.hero.primaryCta}</a>
            <a href="#brands" onClick={go('brands')} className="btn btn-gold">{t.hero.secondaryCta}</a>
          </motion.div>
        </div>
        <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="aspect-[4/3] w-full overflow-hidden border border-gold/30 bg-burgundy/25">
          <img src={heroImage} alt={t.hero.imageAlt} className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}
