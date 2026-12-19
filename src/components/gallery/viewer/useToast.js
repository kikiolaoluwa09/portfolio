import { useCallback, useEffect, useState } from 'react'

const SHOW_MS = 2400

/** A short message that clears itself. Returns `[message, show]`. */
export function useToast() {
  const [toast, setToast] = useState(null) // { message } | null; a new object restarts the timer

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), SHOW_MS)
    return () => clearTimeout(timer)
  }, [toast])

  const show = useCallback((message) => setToast({ message }), [])
  return [toast?.message ?? '', show]
}
