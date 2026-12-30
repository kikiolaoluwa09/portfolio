import { useEffect, useEffectEvent } from 'react'
import { trapFocus } from '../lib/focusTrap'

/**
 * Makes an overlay behave as a modal: locks page scroll, moves focus in and back out, keeps Tab
 * inside, and passes every key press to `onKey`.
 *
 * @param {{ dialogRef: import('react').RefObject<HTMLElement | null>,
 *   initialFocusRef: import('react').RefObject<HTMLElement | null>, onKey: (key: string) => void }} options
 */
export function useModalDialog({ dialogRef, initialFocusRef, onKey }) {
  useEffect(() => {
    const opener = document.activeElement
    const root = document.documentElement
    const previousOverflow = root.style.overflow

    root.style.overflow = 'hidden'
    // The backdrops stop redrawing under it (see ShootingStars).
    root.dataset.modal = ''
    initialFocusRef.current?.focus({ preventScroll: true })

    return () => {
      root.style.overflow = previousOverflow
      delete root.dataset.modal
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [initialFocusRef])

  const handleKeyDown = useEffectEvent((event) => {
    if (event.key === 'Tab') trapFocus(event, dialogRef.current)
    onKey(event.key)
  })

  useEffect(() => {
    const listener = (event) => handleKeyDown(event)
    document.addEventListener('keydown', listener)
    return () => document.removeEventListener('keydown', listener)
  }, [])
}
