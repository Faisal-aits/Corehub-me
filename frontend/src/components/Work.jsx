import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
function Card({ b, label }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <article ref={ref} className="border border-line bg-white">
      <div className="relative aspect-[4/3] overflow-hidden"><motion.div style={{ y }} className="absolute inset-x-0 -top-[10%] flex h-[120%] transform-gpu items-center justify-center bg-stone text-xs font-semibold text-mute will-change-transform">{label}</motion.div></div>
      <div className="border-t border-line p-4"><h3 className="font-medium">{b[0]}</h3><p className="text-xs text-mute">{b[1]}</p></div>
    </article>
  )
}
export default function Work() {
  const { t } = useLang()
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {t.brands.items.map((b, i) => <Card key={i} b={b} label={t.brands.placeholderImage} />)}
      <div className="flex flex-col justify-center border border-line bg-paper p-6"><h3 className="text-lg font-medium">{t.brands.moreTitle}</h3><p className="mt-2 text-sm text-mute">{t.brands.moreBody}</p>
        <a href="#partner" onClick={e => { e.preventDefault(); goTo('partner') }} className="mt-4 text-sm font-semibold text-ink underline decoration-crimson decoration-2 underline-offset-4 transition-colors hover:text-crimson">{t.brands.moreCta}</a></div>
    </div>
  )
}
