const measurementId = 'G-08BJLMTP27'
const productionHosts = ['www.jinyaodesign.com', 'jinyaodesign.com']

let initialized = false

export function initializeAnalytics() {
  if (initialized || !productionHosts.includes(window.location.hostname)) return
  initialized = true

  window.dataLayer ||= []
  window.gtag ||= function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  // The Google tag and the stream's Enhanced Measurement handle page views.
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)
}

/** @param {string} name @param {Record<string, string | undefined>} params */
export function track(name, params) {
  initializeAnalytics()
  if (!initialized) {
    console.debug('[analytics]', name, params)
    return
  }

  window.gtag('event', name, { ...params, send_to: measurementId })
}
