import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function NotFound() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  return (
    <section className="relative z-10 flex min-h-[80vh] items-center pt-32 text-ivory">
      <SEO title={t.notFound.seoTitle} path="/404" />
      <div className="wrap">
        <motion.p {...fadeInUp(0, prefersReducedMotion)} className="text-sm text-gold">{t.notFound.eyebrow}</motion.p>
        <motion.h1 {...fadeInUp(0.08, prefersReducedMotion)} className="mt-2 text-5xl text-ivory md:text-7xl">{t.notFound.title}</motion.h1>
        <motion.p {...fadeInUp(0.16, prefersReducedMotion)} className="mt-4 text-paper">{t.notFound.body}</motion.p>
        <motion.div {...fadeInUp(0.22, prefersReducedMotion)}><Link to="/" className="btn btn-crimson mt-8">{t.notFound.cta}</Link></motion.div>
      </div>
    </section>
  )
}
