import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../i18n'
import { FinalLogoLight } from './BrandLogo'

export function goTo(id) {
  const el = document.getElementById(id); if (!el) return false
  window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' })
  history.replaceState(null, '', '#' + id); return true
}

export function LangToggle({ dark }) {
  const { isAr, setLang, t } = useLang()
  const activeStyle = dark
    ? { backgroundColor: '#FFFFFF', color: '#000000' }
    : { backgroundColor: '#000000', color: '#FFFFFF' }
  return (
    <div
      dir="ltr"
      className={`inline-flex overflow-hidden rounded-full border text-sm font-semibold ${
        dark ? 'border-white/35 text-light' : 'border-ink text-ink'
      }`}
      role="group"
      aria-label={t.nav.langAria}
    >
      <button type="button" onClick={() => setLang('en')} aria-pressed={!isAr} style={!isAr ? activeStyle : undefined} className="px-4 py-2 transition-colors">EN</button>
      <button type="button" onClick={() => setLang('ar')} aria-pressed={isAr} style={isAr ? activeStyle : undefined} className="px-4 py-2 transition-colors">العربية</button>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), { pathname } = useLocation(), navigate = useNavigate()
  const { t } = useLang()
  useEffect(() => { const f = () => setSolid(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const click = (e, id) => { e.preventDefault(); setOpen(false); if (pathname !== '/') { navigate('/'); setTimeout(() => goTo(id), 250) } else goTo(id) }
  const goHome = e => {
    setOpen(false)
    if (pathname === '/') {
      e.preventDefault()
      window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
      if (window.location.hash) history.replaceState(null, '', '/')
    }
  }
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-300 ${solid ? 'bg-ink border-b border-white/15' : 'bg-ink/95 backdrop-blur-md'}`}>
        <div className="wrap flex h-16 items-center justify-between gap-6 text-white">
          <Link to="/" onClick={goHome} aria-label={t.nav.homeAria} dir="ltr" className="flex items-center">
            <FinalLogoLight className="h-8 md:h-9" alt="CoreHub ME" />
          </Link>
          <nav className="hidden gap-5 text-[13px] font-semibold text-light/85 xl:flex">
            {t.nav.items.map(([l, id]) => (
              <a key={id} href={'#' + id} onClick={e => click(e, id)} className="transition-colors hover:text-white">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><LangToggle dark /></div>
            <a href="#contact" onClick={e => click(e, 'contact')} className="btn btn-crimson hidden !py-2.5 md:inline-flex">{t.nav.cta}</a>
            <button className="text-white transition-colors hover:text-light xl:hidden" onClick={() => setOpen(o => !o)} aria-label={t.nav.menuAria} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="absolute inset-x-0 top-full h-[100dvh] bg-ink text-white xl:hidden">
          <nav className="wrap flex flex-col pt-6">
            {t.nav.items.map(([l, id]) => (
              <a key={id} href={'#' + id} onClick={e => click(e, id)} className="border-b border-white/15 py-4 font-display text-2xl transition-colors hover:text-light">{l}</a>
            ))}
            <div className="mt-6 flex items-center gap-4">
              <a href="#contact" onClick={e => click(e, 'contact')} className="btn btn-crimson">{t.nav.cta}</a>
              <LangToggle dark />
            </div>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </header>
  )
}
