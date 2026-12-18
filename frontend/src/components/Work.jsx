import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import lightingPoster from '../assets/brands/poster-lighting.jpg'
import furniturePoster from '../assets/brands/poster-furniture.jpg'
import materialsPoster from '../assets/brands/poster-materials.jpg'
import hospitalityPoster from '../assets/brands/poster-hospitality.jpg'
import lobbyPoster from '../assets/hero-image.png'

const POSTERS = [
  lightingPoster,
  furniturePoster,
  materialsPoster,
  hospitalityPoster,
  lobbyPoster,
]

function BrandLogo({ index }) {
  const shapes = [
    <g key="0"><circle cx="16" cy="16" r="5" /><path d="M16 5v4M16 23v4M5 16h4M23 16h4" /></g>,
    <g key="1"><rect x="7" y="9" width="18" height="13" rx="2" /><path d="M11 22v4M21 22v4" /></g>,
    <g key="2"><polygon points="16,5 26,16 16,27 6,16" /><path d="M10 16h12" /></g>,
    <g key="3"><path d="M8 24V14a8 8 0 0 1 16 0v10M5 24h22" /></g>,
    <g key="4"><path d="M16 5v5M9 10h14l-2 9H11l-2-9zM13 24h6" /></g>,
  ]
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[2.2vmin] w-[2.2vmin] text-gold">
      {shapes[index % shapes.length]}
    </svg>
  )
}

function BrandRingItem({ title, index, count, ringRotation, isAr }) {
  const stepDeg = 360 / count
  const baseDeg = -index * stepDeg
  const isEven = index % 2 === 1
  const transform = useTransform(ringRotation, (r) => `rotate(${baseDeg + r}deg)`)

  return (
    <motion.li
      style={{
        transform,
        transformOrigin: '50% -200vmin',
        transformStyle: 'preserve-3d',
      }}
      className="absolute -left-[25vmin] -top-[25vmin] m-0 h-[50vmin] w-[50vmin]"
    >
      {/* Circular White Number Badge with White Stem */}
      <div
        style={{
          transform: isEven
            ? 'rotateX(90deg) translateZ(-12.5vmin) translateY(15vmin)'
            : 'rotateX(90deg) translateZ(-12.5vmin) translateY(-15vmin)',
          transformStyle: 'preserve-3d',
        }}
        className="absolute left-[calc(50%-2.5vmin)] top-0 flex h-[5vmin] w-[5vmin] items-center justify-center rounded-full border border-white text-[2vmin] font-light text-white"
      >
        <span>{index + 1}</span>
        <span
          aria-hidden="true"
          className={`absolute left-1/2 h-[5vmin] w-[0.15vmin] -translate-x-1/2 bg-white ${isEven ? 'bottom-full' : 'top-full'}`}
        />
      </div>

      {/* Outlined White 3D Brand / Category Title */}
      <span
        style={{
          transform: 'rotateX(90deg) translateZ(-5vmin)',
          transformStyle: 'preserve-3d',
          color: isAr ? '#ffffff' : undefined,
        }}
        className={`absolute inset-0 flex items-center justify-center break-words p-[2vmin] text-center font-display text-[5.4vmin] font-semibold leading-[0.92] ${
          isAr ? 'text-white drop-shadow-[0_2px_10px_rgba(16,13,13,0.9)]' : 'brand-stroke-text uppercase'
        }`}
      >
        {title}
      </span>
    </motion.li>
  )
}

export default function Work() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const stageRef = useRef(null)
  const items = t.brands.showcase

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  const rawVelocity = useVelocity(scrollYProgress)
  const smoothVelocity = useSpring(rawVelocity, { damping: 32, stiffness: 220 })

  const panelY = useTransform(scrollYProgress, [0, 1], ['0%', `-${((items.length - 1) / items.length) * 100}%`])
  const ringRotation = useTransform(scrollYProgress, [0, 1], [0, (items.length - 1) * (360 / items.length)])

  const panelOpacity = useTransform(smoothVelocity, (v) => Math.max(0.25, 1 - Math.abs(v) * 1.3))
  const motionBlur = useTransform(smoothVelocity, (v) => `blur(${Math.min(Math.abs(v) * 3, 3.5).toFixed(2)}px)`)
  const ringScaleX = useTransform(smoothVelocity, (v) => Math.min(1 + Math.abs(v) * 0.7, 2))

  if (prefersReducedMotion) {
    return (
      <div className="wrap pb-20">
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map(([title, subtitle], i) => (
            <article key={title} className="border border-line bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <img src={POSTERS[i % POSTERS.length]} alt={title} className="h-full w-full object-cover" />
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-ink/85">
                  <BrandLogo index={i} />
                </div>
              </div>
              <div className="border-t border-line p-4">
                <h3 className="font-medium text-ink">{title}</h3>
                <p className="text-xs text-mute">{subtitle}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-col justify-between gap-4 border border-gold/50 bg-stone p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-medium text-ink">{t.brands.moreTitle}</h3>
            <p className="mt-1 text-sm text-mute">{t.brands.moreBody}</p>
          </div>
          <a href="#partner" onClick={e => { e.preventDefault(); goTo('partner') }} className="btn btn-crimson shrink-0">
            {t.brands.moreCta}
          </a>
        </div>
      </div>
    )
  }

  return (
    <div ref={stageRef} style={{ color: 'var(--ivory)' }} className="relative h-[480dvh] text-ivory">
      <div className="brand-stage sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Background Scrolling Architectural Brand Posters feathered seamlessly into global shader */}
        <div
          aria-hidden="true"
          className="brand-poster-mask pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <motion.div
            style={{
              y: panelY,
              opacity: panelOpacity,
              filter: motionBlur,
              height: `${items.length * 100}dvh`,
            }}
            className="flex w-full flex-col will-change-transform"
          >
            {items.map(([title], i) => (
              <div
                key={title}
                className="relative h-[100dvh] w-full overflow-hidden"
              >
                <img
                  src={POSTERS[i % POSTERS.length]}
                  alt={title}
                  className="h-full w-full object-cover brightness-110 contrast-125 saturate-0 opacity-80"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background: 'radial-gradient(circle at bottom, rgba(198, 164, 119, 0.85), rgba(64, 20, 23, 0.85) 55%)',
                    transform: i % 2 === 1 ? 'scaleY(-1)' : undefined,
                  }}
                  className="absolute inset-0 mix-blend-darken"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Left & Right Blurred Vignette Edges */}
        <div aria-hidden="true" className="brand-vignette-left" />
        <div aria-hidden="true" className="brand-vignette-right" />

        {/* Top Header Label inside Showcase */}
        <p style={{ color: '#ffffff' }} className="pointer-events-none absolute inset-x-0 top-20 z-20 text-center text-[2.2vmin] font-semibold uppercase tracking-[0.22em] text-white">
          COREHUB <span style={{ color: 'var(--crimson)' }} className="text-crimson">ME</span>{' '}
          <span style={{ color: 'var(--gold)' }} className="text-gold">· PORTFOLIO</span>
        </p>

        {/* 3D Perspective Brand Logo & Title Ring */}
        <motion.div
          style={{
            perspective: '35vmin',
            scaleX: ringScaleX,
            filter: motionBlur,
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-0 w-0 will-change-transform"
        >
          <ul
            style={{
              transform: 'rotateX(-90deg) translateZ(50vmin)',
              transformOrigin: '50% 50%',
            }}
            className="absolute left-1/2 top-[calc(50%-50vmin)] m-0 flex h-0 w-0 list-none flex-wrap p-0"
          >
            {items.map(([title], i) => (
              <BrandRingItem
                key={title}
                title={title}
                index={i}
                count={items.length}
                ringRotation={ringRotation}
                isAr={isAr}
              />
            ))}
          </ul>
        </motion.div>

        {/* Bottom Caption + Partner CTA Strip */}
        <div className="absolute inset-x-0 bottom-4 z-20 flex flex-col items-center gap-2 px-4 text-center">
          <p className="text-[1.6vmin] uppercase tracking-[0.16em] text-paper">
            {t.brands.moreTitle} — <a href="#partner" onClick={e => { e.preventDefault(); goTo('partner') }} style={{ color: 'var(--gold)' }} className="font-semibold text-gold underline underline-offset-4 hover:text-ivory">{t.brands.moreCta}</a>
          </p>
        </div>
      </div>
    </div>
  )
}
