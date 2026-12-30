import { animate, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Nearly critically damped, so each phone glides in and settles without rocking.
const GLIDE = { type: 'spring', stiffness: 90, damping: 16, mass: 0.9 }
const WOBBLE = { stiffness: 170, damping: 18 }
const SQUASH_PER_SPEED = 0.022
const MAX_SQUASH = 0.045
const STAY_MS = 2600
const DRAG_START_PX = 6
// How far a flick carries on, in seconds of its speed.
const FLICK_S = 0.14

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value))

/**
 * An endless carousel that moves on by itself. `position` counts slides and never wraps, so slides
 * work out their own place from it. It waits while the mouse or focus is on it, and stops for good
 * once the visitor moves it themselves; `togglePlaying` starts it again.
 *
 * @param {number} gapPx how far a drag moves it on by one slide
 */
export function useCarousel(gapPx) {
  const shouldReduceMotion = useReducedMotion()
  const position = useMotionValue(0)
  const speed = useVelocity(position)
  const squash = useSpring(
    useTransform(speed, (value) => clamp(Math.abs(value) * SQUASH_PER_SPEED, MAX_SQUASH)),
    WOBBLE,
  )
  const targetRef = useRef(0)
  const dragRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion)
  const [isHeld, setIsHeld] = useState(false)

  function glideTo(target, velocity) {
    targetRef.current = target
    if (shouldReduceMotion) position.jump(target)
    else animate(position, target, { ...GLIDE, velocity })
  }

  useEffect(() => {
    if (!isPlaying || isHeld) return undefined
    const timer = setInterval(() => {
      targetRef.current += 1
      animate(position, targetRef.current, GLIDE)
    }, STAY_MS)
    return () => clearInterval(timer)
  }, [isPlaying, isHeld, position])

  useEffect(() => () => position.stop(), [position])

  /** Moves by whole slides, as the visitor's own choice. */
  const moveBy = (slides) => {
    setIsPlaying(false)
    glideTo(targetRef.current + slides)
  }

  const togglePlaying = () => {
    setIsPlaying((playing) => !playing)
    // Asking it to play wins over the focus that is still on the button.
    setIsHeld(false)
  }

  const endDrag = (event) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    if (!drag.isMoving) return
    const velocity = position.getVelocity()
    glideTo(Math.round(position.get() + velocity * FLICK_S), velocity)
  }

  const handlers = {
    onPointerEnter: (event) => event.pointerType === 'mouse' && setIsHeld(true),
    onPointerLeave: () => setIsHeld(false),
    // Only for the keyboard: a mouse press focuses a button too, and would hold it for good.
    onFocus: (event) => event.target.matches(':focus-visible') && setIsHeld(true),
    onBlur: () => setIsHeld(false),
    onPointerDown(event) {
      if (!event.isPrimary || event.button !== 0) return
      dragRef.current = { pointerId: event.pointerId, x: event.clientX, from: 0, isMoving: false }
    },
    onPointerMove(event) {
      const drag = dragRef.current
      if (!drag || drag.pointerId !== event.pointerId) return
      if (!drag.isMoving) {
        if (Math.abs(event.clientX - drag.x) < DRAG_START_PX) return
        // Catch it wherever it is, even mid-glide.
        position.stop()
        drag.isMoving = true
        drag.x = event.clientX
        drag.from = position.get()
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsPlaying(false)
      }
      position.set(drag.from - (event.clientX - drag.x) / gapPx)
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  }

  return { position, squash, isPlaying, togglePlaying, moveBy, handlers }
}
