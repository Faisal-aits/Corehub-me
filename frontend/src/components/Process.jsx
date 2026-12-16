import { motion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
export default function Process() {
  const { t } = useLang()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="partner" className="relative z-10 bg-ink py-20 text-paper md:py-28"><div className="wrap grid items-center gap-12 md:grid-cols-2">
      <div><p className="mb-3 inline-flex items-center gap-2 text-sm text-paper/70"><span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson" />{t.process.eyebrow}</p><h2 className="text-3xl text-white md:text-5xl">{t.process.title}</h2>
        <p className="mt-4 max-w-md text-paper/75">{t.process.subtitle}</p>
        <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">{t.process.steps.map(([label], i) => <motion.li key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="border-t border-crimson/70 pt-3"><span className="text-xs text-paper/65">{t.process.stepPrefix} {String(i + 1).padStart(2, '0')}</span><p className="mt-1 text-sm text-white">{label}</p></motion.li>)}</ol>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" onClick={go('contact')} className="btn btn-crimson hover:border-paper hover:bg-paper hover:text-ink">{t.process.primaryCta}</a><a href="#contact" onClick={go('contact')} className="btn border-paper/60 text-paper hover:border-paper hover:bg-paper hover:text-ink">{t.process.secondaryCta}</a></div></div>
      <div className="ph aspect-[4/3] border-paper/20 bg-white/5 text-paper/70">{t.process.imageTitle}<br />{t.process.imageDesc}</div>
    </div></section>
  )
}
