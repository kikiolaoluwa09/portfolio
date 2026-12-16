import { useRef } from 'react'
import { useReducedMotion, useSpring, useTransform } from 'framer-motion'

// Underdamped springs (damping ratio ~0.45) so shapes overshoot and settle like a liquid
// surface. X and Y use different stiffness: they drift out of phase, which reads as wobble
// rather than a rigid scale.
const JELLY_X = { stiffness: 380, damping: 20, mass: 1 }
const JELLY_Y = { stiffness: 300, damping: 17, mass: 1 }
// The lean toward the cursor is near critically damped: it should feel pulled, not bouncy.
const PULL_SPRING = { stiffness: 220, damping: 26, mass: 0.6 }
const SLOSH_SPRING = { stiffness: 120, damping: 14, mass: 0.8 }

/**
 * How strongly an element reacts. Pressing flattens it like a drop under a fingertip
 * (wider and shorter). Large surfaces get much smaller numbers: a 4% swell on a card
 * would shove its neighbours visually.
 */
export const liquidPresets = {
  control: { pull: 4, hoverScale: 1.04, pressScaleX: 1.08, pressScaleY: 0.9 },
  card: { pull: 3, hoverScale: 1.012, pressScaleX: 1.02, pressScaleY: 0.98 },
}
const SLOSH_PX = 6
const SLOSH_DEG = 1.2

const clamp = (value) => Math.max(-1, Math.min(1, value))

// Bounds are measured once per hover and reused, so pointermove never forces style/layout work
// while springs are writing transforms. Re-measured after this long in case the page scrolled.
const RECT_MAX_AGE_MS = 250

/**
 * Water-like hover and press response for a trigger, plus a "slosh" value that a floating
 * card can follow so it lags behind the cursor like liquid with inertia.
 *
 * Attach `handlers` to the element that receives pointer events, `triggerRef` to the element
 * whose bounds define the hover area, `triggerStyle` to the element that should deform, and
 * `cardStyle` to the floating card. Hover-only effects are gated to mouse pointers; press
 * applies to every pointer. Reduced motion turns all of it off.
 */
export function useLiquidHover(preset = liquidPresets.control) {
  const { pull, hoverScale, pressScaleX, pressScaleY } = preset
  const shouldReduceMotion = useReducedMotion()
  const triggerRef = useRef(null)
  const isHoveringRef = useRef(false)
  const rectRef = useRef({ rect: null, measuredAt: 0 })

  const scaleX = useSpring(1, JELLY_X)
  const scaleY = useSpring(1, JELLY_Y)
  const pullX = useSpring(0, PULL_SPRING)
  const pullY = useSpring(0, PULL_SPRING)
  const slosh = useSpring(0, SLOSH_SPRING)
  const cardX = useTransform(slosh, (value) => value * SLOSH_PX)
  const cardRotate = useTransform(slosh, (value) => value * SLOSH_DEG)

  function setScale(x, y) {
    scaleX.set(x)
    scaleY.set(y)
  }

  function restScale() {
    const scale = isHoveringRef.current ? hoverScale : 1
    setScale(scale, scale)
  }

  function getRect(now) {
    const cache = rectRef.current
    if (!cache.rect || now - cache.measuredAt > RECT_MAX_AGE_MS) {
      cache.rect = triggerRef.current.getBoundingClientRect()
      cache.measuredAt = now
    }
    return cache.rect
  }

  function reset() {
    isHoveringRef.current = false
    rectRef.current.rect = null
    setScale(1, 1)
    pullX.set(0)
    pullY.set(0)
    slosh.set(0)
  }

  const handlers = shouldReduceMotion
    ? {}
    : {
        onPointerEnter(event) {
          if (event.pointerType !== 'mouse') return
          isHoveringRef.current = true
          restScale()
        },
        onPointerMove(event) {
          if (event.pointerType !== 'mouse' || !triggerRef.current) return
          const rect = getRect(event.timeStamp)
          const nx = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
          const ny = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
          pullX.set(nx * pull)
          pullY.set(ny * pull * 0.6)
          slosh.set(nx)
        },
        onPointerLeave: reset,
        onPointerDown() {
          setScale(pressScaleX, pressScaleY)
        },
        onPointerUp: restScale,
        onPointerCancel: reset,
      }

  return {
    triggerRef,
    handlers,
    triggerStyle: shouldReduceMotion ? undefined : { x: pullX, y: pullY, scaleX, scaleY },
    cardStyle: shouldReduceMotion ? undefined : { x: cardX, rotate: cardRotate },
  }
}
