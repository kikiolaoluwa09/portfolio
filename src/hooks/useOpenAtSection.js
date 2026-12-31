import { useEffect, useRef } from 'react'

// Fonts and images above the section can still move it for a moment after the site appears.
const SETTLE_MS = 3000
const TAKEOVER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown']

/**
 * Opens the page at the section in its address (`/#projects`). The browser can't do this by itself:
 * it looks for the section before React has drawn it. A reload keeps the visitor's own scroll
 * position, unless the loader was in the way.
 *
 * @param {boolean} isReady the site is on screen, not behind the loader
 */
export function useOpenAtSection(isReady) {
  const hadLoader = useRef(!isReady)

  useEffect(() => {
    if (!isReady) return undefined
    const [visit] = performance.getEntriesByType('navigation')
    if (visit && visit.type !== 'navigate' && !hadLoader.current) return undefined
    const section = document.getElementById(window.location.hash.slice(1))
    if (!section) return undefined

    // Runs once on `observe`, then whenever the page changes height.
    const observer = new ResizeObserver(() => section.scrollIntoView({ behavior: 'instant' }))
    const stop = () => {
      observer.disconnect()
      clearTimeout(timer)
      TAKEOVER_EVENTS.forEach((name) => window.removeEventListener(name, stop))
    }
    const timer = setTimeout(stop, SETTLE_MS)
    // Never pull the page away from a visitor who has started using it.
    TAKEOVER_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }))
    observer.observe(document.body)
    return stop
  }, [isReady])
}
