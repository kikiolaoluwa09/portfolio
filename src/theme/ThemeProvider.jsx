import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './ThemeContext'

// Must match the inline script in index.html.
const STORAGE_KEY = 'darkMode'

// index.html has already resolved the saved preference onto <html>,
// so the DOM is the source of truth for the initial value.
const readInitialTheme = () => document.documentElement.classList.contains('dark')

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(isDark))
    } catch (error) {
      if (import.meta.env.DEV) console.warn('[theme] Could not persist the theme preference', error)
      // Storage can be unavailable (e.g. private mode); the theme still applies for this visit.
    }
  }, [isDark])

  const toggleTheme = useCallback(() => setIsDark((dark) => !dark), [])
  const value = useMemo(() => ({ isDark, toggleTheme }), [isDark, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
