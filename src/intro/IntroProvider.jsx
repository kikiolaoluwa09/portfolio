import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { IntroContext } from './IntroContext'

// Must match the inline script in index.html.
const STORAGE_KEY = 'introSeen'

// index.html adds `intro-seen` to <html> pre-paint when the loader was already
// passed in this tab session, so the DOM is the source of truth.
const readInitialEntered = () => document.documentElement.classList.contains('intro-seen')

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

  const enter = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch (error) {
      if (import.meta.env.DEV) console.warn('[intro] Could not persist the intro state', error)
      // Storage unavailable: the intro will simply show again next load.
    }
    setHasEntered(true)
  }, [])

  const value = useMemo(() => ({ hasEntered, enter }), [hasEntered, enter])

  return <IntroContext value={value}>{children}</IntroContext>
}
