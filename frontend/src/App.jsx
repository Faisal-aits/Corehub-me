import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ShaderBackground from './components/ui/shader-background'
import { trackPage } from './utils/analytics'
import { isAuditBot } from './utils/audit'
import Home from './pages/Home'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
export default function App() {
  const [loading, setLoading] = useState(!isAuditBot)
  const done = useCallback(() => setLoading(false), [])
  const { pathname } = useLocation()
  useEffect(() => {
    // Touch devices keep pure native momentum scrolling (no Lenis)
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return
    const lenis = new Lenis({ lerp: 0.1 }); let raf
    const tick = t => { lenis.raf(t); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    window.__lenis = lenis
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null }
  }, [])
  useEffect(() => { window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0); trackPage(pathname) }, [pathname])
  return (
    <>
      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <ShaderBackground />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Legal kind="privacy" path="/privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" path="/terms" />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
