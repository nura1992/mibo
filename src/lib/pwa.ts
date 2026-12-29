export function registerPWA() {
  if (!('serviceWorker' in navigator)) return
  // vite-plugin-pwa will inject virtual module; this fallback keeps dev safe
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone
}
