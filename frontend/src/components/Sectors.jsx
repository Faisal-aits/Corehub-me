import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import riyadhImg from '../assets/markets/riyadh.jpg'
import jeddahImg from '../assets/markets/jeddah.jpg'
import dubaiImg from '../assets/markets/dubai.jpg'
import abudhabiImg from '../assets/markets/abudhabi.jpg'

const CITY_IMAGES = [riyadhImg, jeddahImg, dubaiImg, abudhabiImg]

const INSET_END = 'inset(0% 0% 0% 0%)'

function getKeyholeBounds() {
  if (typeof window === 'undefined' || window.innerWidth >= 768) {
    return {
      inset: 'inset(25% 25% 25% 25%)',
      arrowTop: '78vh',
    }
  }
  const w = window.innerWidth
  const h = window.innerHeight || 800
  const size = Math.min(w * 0.74, h * 0.52)
  const x = (((w - size) / 2 / w) * 100).toFixed(2)
  const y = (((h - size) / 2 / h) * 100).toFixed(2)
  return {
    inset: `inset(${y}% ${x}% ${y}% ${x}%)`,
    arrowTop: `${Math.min(100 - Number(y) + 6, 84).toFixed(1)}%`,
  }
}

function CityShowcase({ city, country, alt, detail, src, isAr, keyhole }) {
  const stageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  const clipPath = useTransform(scrollYProgress, [0, 1], [keyhole.inset, INSET_END])
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0])

  return (
    <article className="relative text-ivory">
      {/* Stacked Country (gold) -> City (ivory) -> Description above the image */}
      <div className="py-16 md:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <motion.p
              {...fadeInUp(0, prefersReducedMotion)}
              className={`block text-xs font-semibold text-gold ${isAr ? '' : 'uppercase tracking-[0.22em]'}`}
            >
              {country}
            </motion.p>
            <motion.h3
              {...fadeInUp(0.1, prefersReducedMotion)}
              className="mt-3 block text-4xl font-semibold leading-[1.1] text-ivory md:text-6xl"
            >
              {city}
            </motion.h3>
            <motion.p
              {...fadeInUp(0.2, prefersReducedMotion)}
              className="mt-5 block text-sm leading-relaxed text-paper md:text-base"
            >
              {detail}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Full-screen city image clipped directly so the live red-and-black shader shows seamlessly around it */}
      <div ref={stageRef} className={prefersReducedMotion ? 'relative h-[75dvh]' : 'relative h-[160dvh]'}>
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <motion.img
            src={src}
            alt={alt}
            style={prefersReducedMotion ? undefined : { clipPath }}
            className="block h-full w-full object-cover"
          />

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: arrowOpacity, top: keyhole.arrowTop }}
              className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: ['-35%', '35%'] }}
                transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              >
                <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="-5 -5 30 30" className="h-auto w-7 rotate-90 stroke-gold">
                  <path d="M 0 10 H 20 L 10 0 M 20 10 L 10 20" strokeWidth="4" strokeLinecap="square" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Sectors() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const [keyhole, setKeyhole] = useState(getKeyholeBounds)

  useEffect(() => {
    const update = () => setKeyhole(getKeyholeBounds())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section id="markets" className="relative z-10 overflow-x-clip text-ivory">
      <div className="wrap py-20 md:py-28">
        <motion.h2
          {...fadeInUp(0, prefersReducedMotion)}
          className="max-w-2xl text-3xl font-semibold leading-[1.1] text-ivory md:text-5xl"
        >
          {t.markets.title}
        </motion.h2>
        <motion.p
          {...fadeInUp(0.12, prefersReducedMotion)}
          className="mt-4 max-w-lg text-paper"
        >
          {t.markets.subtitle}
        </motion.p>
      </div>

      <div>
        {t.markets.items.map(([city, country, alt, detail], i) => (
          <CityShowcase
            key={`${city}-${keyhole.inset}`}
            city={city}
            country={country}
            alt={alt}
            detail={detail}
            src={CITY_IMAGES[i]}
            isAr={isAr}
            keyhole={keyhole}
          />
        ))}
      </div>

      <div className="wrap py-12">
        <motion.p {...fadeInUp(0, prefersReducedMotion)} className="text-sm text-paper">
          <span className="me-3 font-semibold text-gold">{t.markets.workWith}</span>
          {t.markets.audiences.map(a => <span key={a} className="me-5 inline-block">{a}</span>)}
        </motion.p>
      </div>
    </section>
  )
}
