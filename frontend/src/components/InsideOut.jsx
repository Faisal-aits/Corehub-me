import { Fragment } from 'react'
import { motion } from 'framer-motion'

// Center-out stagger with word wrappers so words never break mid-word across lines
export default function InsideOut({ text, className = '', as: Tag = 'span' }) {
  const isArabic = /[\u0600-\u06FF]/.test(text)
  const tokens = text.split(/(\s+)/)

  if (isArabic) {
    const words = tokens.filter((tok) => !/^\s+$/.test(tok) && tok.length > 0)
    const mid = (words.length - 1) / 2
    let wordIdx = 0
    return (
      <Tag className={className} aria-label={text}>
        {tokens.map((tok, i) => {
          if (!tok) return null
          if (/^\s+$/.test(tok)) return <Fragment key={`${text}-s-${i}`}>{tok}</Fragment>
          const idx = wordIdx++
          return (
            <motion.span
              aria-hidden
              key={`${text}-w-${i}`}
              className="inline-block whitespace-nowrap"
              initial={{ opacity: 0, y: '0.4em' }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.6, delay: Math.abs(idx - mid) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {tok}
            </motion.span>
          )
        })}
      </Tag>
    )
  }

  const totalChars = [...text].length
  const mid = (totalChars - 1) / 2
  let charIdx = 0

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((tok, ti) => {
        if (!tok) return null
        if (/^\s+$/.test(tok)) {
          charIdx += [...tok].length
          return <Fragment key={`${text}-s-${ti}`}>{tok}</Fragment>
        }
        return (
          <span key={`${text}-w-${ti}`} className="inline-block whitespace-nowrap">
            {[...tok].map((ch, ci) => {
              const idx = charIdx++
              return (
                <motion.span
                  aria-hidden
                  key={`${text}-c-${ti}-${ci}`}
                  className="inline-block"
                  initial={{ opacity: 0, y: '0.4em' }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 'some' }}
                  transition={{ duration: 0.6, delay: Math.abs(idx - mid) * 0.02, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              )
            })}
          </span>
        )
      })}
    </Tag>
  )
}
