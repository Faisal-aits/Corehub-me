import { motion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
export default function Process() {
  const { t } = useLang()
  const go = id => e => { e.preventDefault(); goTo(id) }
  return (
    <section id="partner" className="relative z-10 bg-[#1e1e1e] py-20 text-paper md:py-28"><div className="wrap grid items-center gap-12 md:grid-cols-2">
      <div><p className="mb-3 text-sm text-paper/60">{t.process.eyebrow}</p><h2 className="text-3xl md:text-5xl">{t.process.title}</h2>
        <p className="mt-4 max-w-md text-paper/70">{t.process.subtitle}</p>
        <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">{t.process.steps.map(([label], i) => <motion.li key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="border-t border-white/30 pt-3"><span className="text-xs text-paper/60">{t.process.stepPrefix} {String(i + 1).padStart(2, '0')}</span><p className="mt-1 text-sm">{label}</p></motion.li>)}</ol>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" onClick={go('contact')} className="btn border-paper bg-paper text-ink hover:bg-transparent hover:text-paper">{t.process.primaryCta}</a><a href="#contact" onClick={go('contact')} className="btn border-paper/60 text-paper hover:bg-paper hover:text-ink">{t.process.secondaryCta}</a></div></div>
      <div className="ph aspect-[4/3] border-white/15 bg-white/5 text-paper/70">{t.process.imageTitle}<br />{t.process.imageDesc}</div>
    </div></section>
  )
}
