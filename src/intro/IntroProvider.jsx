import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { IntroContext } from './IntroContext'

// Both must match the inline script in index.html.
const STORAGE_KEY = 'introSeenAt'
const REPLAY_AFTER_MS = 30 * 60 * 1000

// index.html adds `intro-seen` to <html> pre-paint when this tab was in use
// recently, so the DOM is the source of truth.
const readInitialEntered = () => document.documentElement.classList.contains('intro-seen')

/** Notes that this tab is in use. sessionStorage is per tab, so a new tab has no note. */
function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(Date.now()))
  } catch (error) {
    if (import.meta.env.DEV) console.warn('[intro] Could not persist the intro state', error)
    // Storage unavailable: the intro will simply show again next load.
  }
}

/**
 * Owns the "has the visitor entered the site" state. Until they do, the page
 * stays non-scrollable and the LoadingScreen covers it.
 */
export function IntroProvider({ children }) {
  const [hasEntered, setHasEntered] = useState(readInitialEntered)

  // React is now rendering its own loader (or the site), so drop the static boot loader.
  useLayoutEffect(() => {
    document.getElementById('boot-loader')?.remove()
  }, [])

  useEffect(() => {
    if (hasEntered) return undefined
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previousOverflow
    }
  }, [hasEntered])

  // Coming back to a tab left alone for long starts the site afresh, intro included.
  useEffect(() => {
    if (!hasEntered) return undefined
    let hiddenAt = null
    markSeen()

    const onVisibilityChange = () => {
      if (document.hidden) {
        hiddenAt = Date.now()
        markSeen()
        return
      }
      const wasAwayLong = hiddenAt !== null && Date.now() - hiddenAt >= REPLAY_AFTER_MS
      // Offline, a reload would swap a working page for the browser's error page.
      if (!wasAwayLong || !navigator.onLine) return
      // The page also hides as it unloads, which would mark the intro as seen again.
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.location.reload()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [hasEntered])

  const enter = useCallback(() => setHasEntered(true), [])

  const value = useMemo(() => ({ hasEntered, enter }), [hasEntered, enter])

  return <IntroContext value={value}>{children}</IntroContext>
}
