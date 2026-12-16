import { motion } from 'framer-motion'
import { useLang } from '../i18n'
export default function Sectors() {
  const { t } = useLang()
  return (
    <section id="markets" className="relative z-10 bg-paper py-20 md:py-28"><div className="wrap">
      <h2 className="max-w-2xl text-3xl md:text-5xl">{t.markets.title}</h2>
      <p className="mt-4 max-w-lg text-mute">{t.markets.subtitle}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{t.markets.items.map(([c, k, img], i) => (
        <motion.div key={c} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="border border-line bg-white">
          <div className="ph h-40 border-0 border-b border-line">{t.markets.cityImage}<br />{img}</div><div className="p-5"><h3 className="text-xl">{c}</h3><p className="text-sm text-mute">{k}</p></div></motion.div>))}</div>
      <p className="mt-8 text-sm text-mute"><span className="me-3 font-semibold text-ink">{t.markets.workWith}</span>{t.markets.audiences.map(a => <span key={a} className="me-5 inline-block">{a}</span>)}</p>
    </div></section>
  )
}
