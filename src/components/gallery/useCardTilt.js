import { useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

const TILT_SPRING = { stiffness: 260, damping: 22 }
const MAX_TILT_DEG = 10
// Bounds are cached, then re-measured after this long because the fan moves under the pointer.
const RECT_MAX_AGE_MS = 250

/**
 * 3D tilt toward the pointer, plus the position of a glare that follows it. Call `track` with
 * pointer events from the card and `reset` when the pointer leaves.
 */
export function useCardTilt() {
  const rectRef = useRef({ rect: null, measuredAt: 0 })
  // Pointer position over the card, normalised to 0..1 (0.5 = centre).
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]), TILT_SPRING)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]), TILT_SPRING)
  // The glare is a pre-drawn highlight twice the card's size, centred on its top-left corner and
  // moved by transform, so following the cursor never repaints. Translate % is of its own size
  // (2x the card), hence the 50%.
  const glareX = useTransform(pointerX, (value) => `${value * 50}%`)
  const glareY = useTransform(pointerY, (value) => `${value * 50}%`)

  function track(event) {
    const cache = rectRef.current
    if (!cache.rect || event.timeStamp - cache.measuredAt > RECT_MAX_AGE_MS) {
      cache.rect = event.currentTarget.getBoundingClientRect()
      cache.measuredAt = event.timeStamp
    }
    pointerX.set((event.clientX - cache.rect.left) / cache.rect.width)
    pointerY.set((event.clientY - cache.rect.top) / cache.rect.height)
  }

  function reset() {
    rectRef.current.rect = null
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  return { track, reset, tiltStyle: { rotateX, rotateY }, glareStyle: { x: glareX, y: glareY } }
}
