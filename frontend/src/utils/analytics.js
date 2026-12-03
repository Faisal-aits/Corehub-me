export function trackPage(path) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: 'page_view', page_path: path })
  if (typeof window.gtag === 'function') window.gtag('event', 'page_view', { page_path: path })
}
