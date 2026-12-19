import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'

/** True once the page is scrolled past `distance` px. Re-renders only when that changes. */
export function useHasScrolled(distance) {
  const { scrollY } = useScroll()
  const [hasScrolled, setHasScrolled] = useState(() => window.scrollY > distance)
  useMotionValueEvent(scrollY, 'change', (value) => setHasScrolled(value > distance))
  return hasScrolled
}
