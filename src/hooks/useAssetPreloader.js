import { useEffect, useState } from 'react'
import {
  collectImageUrls,
  loadFonts,
  nextPaint,
  preloadImages,
  wait,
  waitForWindowLoad,
} from '../lib/preload'

// Share of the bar each task fills. Images dominate because they are the real wait.
const WEIGHTS = { images: 0.9, fonts: 0.05, page: 0.05 }

// Keeps the loader from flashing past on cached visits.
const MIN_DURATION_MS = 1200

// After this, visitors may continue even if downloads are still running.
const TIMEOUT_MS = 15_000

// Held below 100% until every task has settled and the page has painted.
const MAX_PARTIAL_PROGRESS = 0.99

/**
 * Tracks everything the site needs before it is shown: every <img> rendered
 * inside #root (byte-weighted), web fonts, the window `load` event, and a final
 * paint. Call it from a component rendered in the same tree as the page, so the
 * page's images are already in the DOM when the effect runs.
 *
 * @returns {{ progress: number, isComplete: boolean, isTimedOut: boolean }}
 *   `progress` is 0..1 and never decreases.
 */
export function useAssetPreloader() {
  const [state, setState] = useState({ progress: 0, isComplete: false, isTimedOut: false })

  useEffect(() => {
    let cancelled = false
    let frame = 0
    let best = 0
    let isComplete = false
    const parts = { images: 0, fonts: 0, page: 0 }

    // Batch updates to at most one per frame: image chunks arrive very often.
    const publish = () => {
      frame = 0
      if (cancelled) return
      const raw = parts.images * WEIGHTS.images + parts.fonts * WEIGHTS.fonts + parts.page * WEIGHTS.page
      best = Math.max(best, isComplete ? 1 : Math.min(raw, MAX_PARTIAL_PROGRESS))
      setState((previous) => ({ ...previous, progress: best, isComplete }))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(publish)
    }

    const images = preloadImages(collectImageUrls(document.getElementById('root')), (fraction) => {
      parts.images = fraction
      schedule()
    })
    const fonts = loadFonts().then(() => {
      parts.fonts = 1
      schedule()
    })
    const page = waitForWindowLoad().then(() => {
      parts.page = 1
      schedule()
    })

    Promise.all([images.done, fonts, page, wait(MIN_DURATION_MS)])
      .then(nextPaint)
      .then(() => {
        isComplete = true
        schedule()
      })

    const timeout = setTimeout(() => {
      if (!cancelled) setState((previous) => ({ ...previous, isTimedOut: true }))
    }, TIMEOUT_MS)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
      // Downloads keep running so they still warm the cache; we just stop listening.
      images.stop()
    }
  }, [])

  return state
}
