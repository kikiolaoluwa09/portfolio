// Only Chromium renders SVG filters inside `backdrop-filter`, which live
// refraction needs. Safari and Firefox parse it but draw nothing, so they get
// the clear CSS fallback instead.

let cached

function isChromium() {
  const brands = navigator.userAgentData?.brands
  if (brands) return brands.some(({ brand }) => brand === 'Chromium')
  // userAgentData is missing on insecure origins; fall back to the UA string.
  // iOS browsers (CriOS, EdgiOS) are WebKit underneath, so they're excluded.
  const ua = navigator.userAgent
  return /Chrome\/|Chromium\//.test(ua) && !/CriOS|EdgiOS|FxiOS|Firefox/.test(ua)
}

export function supportsRefraction() {
  if (cached === undefined) {
    cached =
      typeof window !== 'undefined' &&
      typeof CSS !== 'undefined' &&
      CSS.supports('backdrop-filter', 'url(#a)') &&
      isChromium()
  }
  return cached
}
