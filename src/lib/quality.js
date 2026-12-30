// Decides whether this device gets the lighter version of the effects ("lite"): fewer particles,
// lower frame rates for the decorations, and glass that doesn't bend. Weak hardware starts lite;
// any other device drops to it if scrolling is measured to be slow. It never goes back up during a
// visit, so nothing flickers between the two.

const LOW_CORES = 2
const LOW_MEMORY_GB = 4
// Below about 40 frames a second movement stops looking smooth.
const SLOW_FRAME_MS = 25
const SAMPLE_FRAMES = 45
const MIN_FRAMES = 20
// Two slow scrolls in a row: one alone may only be an image decoding.
const SLOW_SAMPLES = 2

const listeners = new Set()
let isLite = false

const hasWeakHardware = () =>
  (navigator.hardwareConcurrency ?? Infinity) <= LOW_CORES ||
  (navigator.deviceMemory ?? Infinity) < LOW_MEMORY_GB ||
  Boolean(navigator.connection?.saveData)

function goLite() {
  isLite = true
  // For the CSS loops, see `.lite` in index.css.
  document.documentElement.classList.add('lite')
  for (const listener of listeners) listener()
}

/** Call once, before the first render. */
export function startQualityWatch() {
  if (hasWeakHardware()) {
    goLite()
    return
  }

  let slowSamples = 0
  let isSampling = false
  let scrolledAt = 0

  const sample = () => {
    const gaps = []
    let last = 0
    const step = (time) => {
      if (last) gaps.push(time - last)
      last = time
      const isScrolling = performance.now() - scrolledAt < 150
      if (isScrolling && !document.hidden && gaps.length < SAMPLE_FRAMES) {
        requestAnimationFrame(step)
        return
      }
      isSampling = false
      if (gaps.length < MIN_FRAMES || document.hidden) return
      gaps.sort((a, b) => a - b)
      slowSamples = gaps[Math.floor(gaps.length / 2)] > SLOW_FRAME_MS ? slowSamples + 1 : 0
      if (slowSamples < SLOW_SAMPLES) return
      window.removeEventListener('scroll', handleScroll)
      goLite()
    }
    requestAnimationFrame(step)
  }
  const handleScroll = () => {
    scrolledAt = performance.now()
    if (isSampling) return
    isSampling = true
    sample()
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
}

export const getIsLite = () => isLite

export function subscribeToQuality(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
