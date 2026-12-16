import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Water ripples spawned where an element is pressed. Pair with `<Ripples>`: call `spawn`
 * from `onPointerDown` and render `<Ripples ripples={ripples} onDone={remove} />` inside the
 * pressed element (which must be `relative`). Reduced motion spawns nothing.
 */
export function useRipple() {
  const [ripples, setRipples] = useState([])
  const nextIdRef = useRef(0)
  const shouldReduceMotion = useReducedMotion()

  function spawn(event) {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    // Big enough to reach the farthest corner from any press point.
    const size = Math.hypot(rect.width, rect.height) * 2
    const ripple = {
      id: nextIdRef.current++,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      size,
    }
    setRipples((current) => [...current, ripple])
  }

  function remove(id) {
    setRipples((current) => current.filter((ripple) => ripple.id !== id))
  }

  return { ripples, spawn, remove }
}
