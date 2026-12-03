import { motion } from 'framer-motion'
// Center-out stagger (word-based for connected scripts like Arabic, character-based for Latin)
export default function InsideOut({ text, className = '', as: Tag = 'span' }) {
  const isArabic = /[\u0600-\u06FF]/.test(text)
  const units = isArabic ? text.split(/(\s+)/) : [...text]
  const mid = (units.length - 1) / 2
  const step = isArabic ? 0.06 : 0.02
  return (
    <Tag className={className} aria-label={text}>
      {units.map((unit, i) => (
        <motion.span
          aria-hidden
          key={`${text}-${i}`}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: '0.4em' }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: Math.abs(i - mid) * step, ease: [0.22, 1, 0.36, 1] }}
        >
          {unit}
        </motion.span>
      ))}
    </Tag>
  )
}
