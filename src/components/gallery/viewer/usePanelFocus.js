import { useEffect, useRef } from 'react'

/**
 * Moves focus to a panel's first button when it opens, and back to the control that opened it when
 * it closes, unless something else has taken focus by then. Returns the panel's ref.
 */
export function usePanelFocus() {
  const panelRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    panelRef.current?.querySelector('button:not([disabled])')?.focus({ preventScroll: true })

    return () => {
      const isFocusLost = !document.activeElement || document.activeElement === document.body
      if (isFocusLost && opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  return panelRef
}
