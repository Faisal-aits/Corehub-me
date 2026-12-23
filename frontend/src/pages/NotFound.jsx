import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function NotFound() {
  const { t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  return (
    <section className="relative z-10 flex min-h-[80vh] items-center bg-ink pt-32 text-white">
      <SEO title={t.notFound.seoTitle} path="/404" />
      <div className="wrap">
        <span aria-hidden="true" className="red-bar mb-3 block" />
        <motion.p {...fadeInUp(0, prefersReducedMotion)} className="text-sm font-semibold text-light">{t.notFound.eyebrow}</motion.p>
        <motion.h1 {...fadeInUp(0.08, prefersReducedMotion)} className="mt-2 text-5xl text-white md:text-7xl">{t.notFound.title}</motion.h1>
        <motion.p {...fadeInUp(0.16, prefersReducedMotion)} className="mt-4 text-light/80">{t.notFound.body}</motion.p>
        <motion.div {...fadeInUp(0.22, prefersReducedMotion)}><Link to="/" className="btn btn-crimson mt-8">{t.notFound.cta}</Link></motion.div>
      </div>
    </section>
  )
}
