import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../i18n'
import { BrandmarkLight } from './BrandLogo'

export default function Preloader({ onDone }) {
  const { t, isAr } = useLang()
  useEffect(() => {
    const a = setTimeout(onDone, 2050)
    const b = setTimeout(onDone, 3300) // absolute fail-safe: never hang on the preloader
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink text-light"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          dir="ltr"
          initial={{ opacity: 0, scale: 0.88, clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.88, 1, 1.02, 0.94],
            clipPath: [
              'inset(100% 0% 0% 0%)',
              'inset(0% 0% 0% 0%)',
              'inset(0% 0% 0% 0%)',
              'inset(0% 0% 100% 0%)',
            ],
          }}
          transition={{ duration: 1.95, times: [0, 0.42, 0.72, 1], ease: [0.76, 0, 0.24, 1] }}
        >
          <BrandmarkLight className="h-24 md:h-28" alt="CoreHub ME" />
        </motion.div>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.95, times: [0, 0.42, 0.72, 1], ease: 'easeInOut' }}
          className={`mt-6 h-[2px] w-36 bg-crimson ${isAr ? 'origin-right' : 'origin-left'}`}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.95, times: [0, 0.42, 0.72, 1] }}
          className="mt-4 text-xs text-light"
        >
          {t.preloader.subtitle}
        </motion.p>
      </div>
    </motion.div>
  )
}
