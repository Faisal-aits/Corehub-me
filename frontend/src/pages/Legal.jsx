import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Legal({ kind = 'privacy', path = '/privacy' }) {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const title = kind === 'terms' ? t.legal.termsTitle : t.legal.privacyTitle
  return (
    <section className="relative z-10 min-h-[70vh] pt-36 text-ivory">
      <SEO title={title} path={path} />
      <div className="wrap">
        <motion.h1 {...fadeInUp(0, prefersReducedMotion)} className="text-4xl text-ivory md:text-6xl">{title}</motion.h1>
        <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 text-paper">{t.legal.placeholder}</motion.p>
      </div>
    </section>
  )
}
