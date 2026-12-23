import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Legal({ kind = 'privacy', path = '/privacy' }) {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const title = kind === 'terms' ? t.legal.termsTitle : t.legal.privacyTitle
  return (
    <section className="relative z-10 min-h-[70vh] bg-white pt-36 text-ink">
      <SEO title={title} path={path} />
      <div className="wrap">
        <span aria-hidden="true" className="red-bar mb-4 block" />
        <motion.h1 {...fadeInUp(0, prefersReducedMotion)} className="text-4xl text-ink md:text-6xl">{title}</motion.h1>
        <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 text-mute">{t.legal.placeholder}</motion.p>
      </div>
    </section>
  )
}
