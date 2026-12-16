import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../i18n'

export default function Preloader({ onDone }) {
  const { t, isAr } = useLang()
  useEffect(() => {
    const a = setTimeout(onDone, 1900)
    const b = setTimeout(onDone, 3200) // absolute fail-safe: never hang on the preloader
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink text-paper" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <div className="text-center">
        <motion.div
          dir="ltr"
          initial={{ opacity: 0, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, letterSpacing: '0.2em' }}
          transition={{ duration: 1.2 }}
          className="font-display text-4xl font-semibold text-white md:text-6xl"
        >
          COREHUB <span className="font-normal text-crimson">ME</span>
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className={`mx-auto mt-5 h-px w-40 bg-crimson ${isAr ? 'origin-right' : 'origin-left'}`}
        />
        <p className="mt-4 text-xs text-paper/75">{t.preloader.subtitle}</p>
      </div>
    </motion.div>
  )
}
