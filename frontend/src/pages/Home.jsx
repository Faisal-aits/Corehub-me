import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Sectors from '../components/Sectors'
import Process from '../components/Process'
import Philosophy from '../components/Philosophy'
import Contact from '../components/Contact'
import { goTo } from '../components/Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Home() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <SEO path="/" description={t.seo.homeDescription} />
      <Hero />
      <section id="about" className="relative z-10 bg-white py-20 text-ink md:py-28">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="ph aspect-square">
            {t.about.imageTitle}<br />{t.about.imageDesc}
          </motion.div>
          <div>
            <motion.h2 {...fadeInUp(0, prefersReducedMotion)} className="text-3xl text-ink md:text-5xl">
              {t.about.title}
            </motion.h2>
            <motion.div {...fadeInUp(0.1, prefersReducedMotion)} className="mt-5 max-w-lg space-y-3 text-mute">
              {t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="mt-8 grid max-w-lg grid-cols-2 gap-6">
              <div className="border-t-2 border-gold pt-3">
                <h3 className="text-sm font-semibold">{t.about.visionTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.visionBody}</p>
              </div>
              <div className="border-t-2 border-crimson pt-3">
                <h3 className="text-sm font-semibold">{t.about.approachTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.approachBody}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" style={{ color: 'var(--ivory)' }} className="relative z-10 overflow-x-clip py-20 text-ivory md:py-28">
        <div className="wrap">
          <motion.h2 {...fadeInUp(0, prefersReducedMotion)} className="max-w-2xl text-3xl text-ivory md:text-5xl">
            {t.services.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.1, prefersReducedMotion)} style={{ color: 'var(--paper)' }} className="mt-4 max-w-lg text-paper">
            {t.services.subtitle}
          </motion.p>
          <div style={{ borderColor: 'rgba(198, 164, 119, 0.25)' }} className="mt-12 border-t border-gold/25">
            {t.services.items.map(([title, desc], i) => (
              <motion.div
                key={title}
                {...fadeInUp(i * 0.05, prefersReducedMotion)}
                style={{ borderColor: 'rgba(198, 164, 119, 0.25)' }}
                className="service-row group border-b border-gold/25 py-6 transition-colors hover:border-gold/60 md:py-8"
              >
                <h3 className="service-title text-2xl font-medium text-ivory transition-colors group-hover:text-crimson md:text-3xl">
                  {title}
                </h3>
                <p style={{ color: 'var(--paper)' }} className="mt-2 max-w-2xl text-sm leading-relaxed text-paper md:text-base">
                  {desc}
                </p>
              </motion.div>
            ))}
            <motion.div
              {...fadeInUp(0.3, prefersReducedMotion)}
              style={{ borderColor: 'rgba(198, 164, 119, 0.25)' }}
              className="service-row group border-b border-gold/25 py-6 transition-colors hover:border-gold/60 md:py-8"
            >
              <h3 className="service-title text-2xl font-medium text-ivory transition-colors group-hover:text-crimson md:text-3xl">
                {t.services.ctaTitle}
              </h3>
              <p style={{ color: 'var(--paper)' }} className="mt-2 max-w-2xl text-sm leading-relaxed text-paper md:text-base">
                {t.services.ctaBody}
              </p>
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); goTo('contact') }}
                style={{ color: 'var(--gold)' }}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold underline underline-offset-4 transition-colors hover:text-ivory"
              >
                {t.services.ctaLink}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="brands" className="relative z-10 overflow-x-clip pt-20 text-ivory md:pt-28" style={{ color: 'var(--ivory)' }}>
        <div className="wrap pb-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <motion.h2 {...fadeInUp(0, prefersReducedMotion)} className="max-w-2xl text-3xl text-ivory md:text-5xl" style={{ color: 'var(--ivory)' }}>
                {t.brands.title}
              </motion.h2>
              <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 max-w-lg text-paper" style={{ color: 'var(--paper)' }}>
                {t.brands.subtitle}
              </motion.p>
            </div>
            <motion.a {...fadeInUp(0.15, prefersReducedMotion)} href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-gold self-start">
              {t.brands.enquireCta}
            </motion.a>
          </div>
        </div>
        <Work />
      </section>

      <Sectors />
      <Philosophy />
      <Process />
      <Contact />
    </>
  )
}
