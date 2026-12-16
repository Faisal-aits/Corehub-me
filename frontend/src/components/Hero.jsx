import { Fragment } from 'react'
import { motion } from 'framer-motion'
import ShaderBackground from './ui/shader-background'
import InsideOut from './InsideOut'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import heroImage from '../assets/hero-image.png'
export default function Hero() {
  const { t, isAr } = useLang()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section className="relative z-10 min-h-[100dvh] pt-28 text-paper md:pt-36">
      <ShaderBackground />
      <div className="wrap relative z-10 grid items-center gap-10 pb-20 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-sm text-paper/80"><span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson" />{t.hero.eyebrow}</p>
          <h1 className={`text-5xl font-medium text-white md:text-7xl ${isAr ? 'leading-[1.2]' : 'leading-[1.02]'}`}>
            {t.hero.lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                <InsideOut text={line} />
              </Fragment>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-6 max-w-md leading-relaxed text-paper/80">{t.hero.lead}</motion.p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#partner" onClick={go('partner')} className="btn btn-crimson hover:border-paper hover:bg-paper hover:text-ink">{t.hero.primaryCta}</a><a href="#brands" onClick={go('brands')} className="btn border-paper/60 text-paper hover:border-paper hover:bg-paper hover:text-ink">{t.hero.secondaryCta}</a></div>
        </div>
        <div className="aspect-[4/3] w-full overflow-hidden border border-paper/20 bg-white/5">
          <img src={heroImage} alt={t.hero.imageAlt} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  )
}
