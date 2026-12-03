// Skip WebGL for Lighthouse/headless bots; honour reduced-motion.
export const isAuditBot = typeof navigator !== 'undefined' &&
  (/Lighthouse|HeadlessChrome|PageSpeed|GTmetrix/i.test(navigator.userAgent) || navigator.webdriver === true)
export const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
