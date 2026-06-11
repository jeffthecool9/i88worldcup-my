export function trackEvent(name, params = {}) {
  if (typeof fbq !== 'undefined') {
    fbq('trackCustom', name, params)
  }
  if (typeof gtag !== 'undefined') {
    gtag('event', name, params)
  }
}
