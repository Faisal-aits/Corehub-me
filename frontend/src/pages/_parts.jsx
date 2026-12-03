import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { breadcrumb } from '../utils/seoSchemas'
export const PageHead = ({ crumb, path, title, intro, seoDesc }) => (
  <>
    <SEO title={crumb} path={path} description={seoDesc || intro} schema={[breadcrumb([['Home', '/'], [crumb, path]])]} />
    <section className="bg-stone/50 pb-14 pt-36 md:pt-48"><div className="wrap">
      <p className="mb-3 text-xs text-mute"><Link className="underline" to="/">Home</Link> / {crumb}</p>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl md:text-6xl">{title}</motion.h1>
      <p className="mt-5 max-w-xl text-mute">{intro}</p></div></section>
  </>
)
export const Tags = ({ items }) => <div className="mt-3 flex flex-wrap gap-2">{items.map(t => <span key={t} className="border border-line bg-white px-2.5 py-1 text-xs text-mute">{t}</span>)}</div>
