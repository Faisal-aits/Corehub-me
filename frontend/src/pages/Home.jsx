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
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <SEO path="/" description={t.seo.homeDescription} />
      <Hero />

      <section id="about" className="relative z-10 bg-white py-24 text-ink md:py-32">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="ph aspect-square">
            {t.about.imageTitle}<br />{t.about.imageDesc}
          </motion.div>
          <div>
            <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
              <span aria-hidden="true" className="red-bar mb-3 block" />
              <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
                {t.nav.items[0][0]}
              </p>
            </motion.div>
            <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="text-3xl text-ink md:text-5xl">
              {t.about.title}
            </motion.h2>
            <motion.div {...fadeInUp(0.12, prefersReducedMotion)} className="mt-6 max-w-lg space-y-3 text-mute">
              {t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="mt-10 grid max-w-lg grid-cols-2 gap-6">
              <div className="border-t-2 border-crimson pt-3">
                <h3 className="text-sm font-semibold text-ink">{t.about.visionTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.visionBody}</p>
              </div>
              <div className="border-t-2 border-ink pt-3">
                <h3 className="text-sm font-semibold text-ink">{t.about.approachTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.approachBody}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="relative z-10 overflow-x-clip bg-ink py-24 text-white md:py-32">
        <div className="wrap">
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <span aria-hidden="true" className="red-bar mb-3 block" />
            <p className={`text-xs font-semibold text-light ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
              {t.nav.items[1][0]}
            </p>
          </motion.div>
          <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="max-w-2xl text-3xl text-white md:text-5xl">
            {t.services.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 max-w-lg text-light opacity-80">
            {t.services.subtitle}
          </motion.p>
          <div className="mt-12 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.18)' }}>
            {t.services.items.map(([title, desc], i) => (
              <motion.div
                key={title}
                {...fadeInUp(i * 0.05, prefersReducedMotion)}
                style={{ borderColor: 'rgba(255, 255, 255, 0.18)' }}
                className="service-row group border-b py-6 transition-colors md:py-8"
              >
                <h3 className="service-title text-2xl text-white transition-colors group-hover:text-crimson md:text-3xl">
                  {title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-light opacity-80 md:text-base">
                  {desc}
                </p>
              </motion.div>
            ))}
            <motion.div
              {...fadeInUp(0.3, prefersReducedMotion)}
              style={{ borderColor: 'rgba(255, 255, 255, 0.18)' }}
              className="service-row group border-b py-6 transition-colors md:py-8"
            >
              <h3 className="service-title text-2xl text-white transition-colors group-hover:text-crimson md:text-3xl">
                {t.services.ctaTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-light opacity-80 md:text-base">
                {t.services.ctaBody}
              </p>
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); goTo('contact') }}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 transition-colors hover:text-light"
              >
                {t.services.ctaLink} →
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="brands" className="relative z-10 overflow-x-clip bg-white pt-24 text-ink md:pt-32">
        <div className="wrap pb-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
                <span aria-hidden="true" className="red-bar mb-3 block" />
                <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
                  {t.nav.items[2][0]}
                </p>
              </motion.div>
              <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="max-w-2xl text-3xl text-ink md:text-5xl">
                {t.brands.title}
              </motion.h2>
              <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 max-w-lg text-mute">
                {t.brands.subtitle}
              </motion.p>
            </div>
            <motion.a {...fadeInUp(0.15, prefersReducedMotion)} href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }} className="btn btn-line self-start">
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
