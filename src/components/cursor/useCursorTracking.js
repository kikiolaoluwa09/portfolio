import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { INTERACTIVE } from '../../lib/interactive'

const FLIGHT_PER_PX_S = 1 / 1300 // full tilt at this speed
const FLIGHT_SPRING = { stiffness: 200, damping: 20 }
const STOP_AFTER_MS = 120 // straighten up after the pointer stops
const IDLE_AFTER_MS = 4500
const RECHECK_MS = 120
const VELOCITY_SMOOTHING = 0.4 // share of the previous velocity kept each move
const READING = 'p, h1, h2, h3, h4, li, blockquote'
const NOTHING = { kind: 'page', label: null }

const clamp = (value) => Math.min(1, Math.max(-1, value))

/** What the cursor is over. A `data-cursor` attribute names what pressing there does. */
function describe(element) {
  const control = element?.closest?.(`${INTERACTIVE}, [data-cursor]`)
  if (control) return { kind: 'control', label: control.dataset.cursor ?? null }
  return element?.closest?.(READING) ? { kind: 'text', label: null } : NOTHING
}

/**
 * Follows the mouse for the custom cursor: where it is, which way it is flying, and what is under it.
 *
 * @param {{ trailRef: { current: object | null }, artRef: { current: { hotspot: number[], emitter: number[] } },
 *   shouldReduceMotion: boolean }} options
 */
export function useCursorTracking({ trailRef, artRef, shouldReduceMotion }) {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  // Which way the pointer is travelling, -1 to 1 each way (y up).
  const flightX = useSpring(0, FLIGHT_SPRING)
  const flightY = useSpring(0, FLIGHT_SPRING)
  const [isVisible, setIsVisible] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isIdle, setIsIdle] = useState(false)
  const [target, setTarget] = useState(NOTHING)

  useEffect(() => {
    let last = null
    let vx = 0
    let vy = 0
    let stopTimer = 0
    let idleTimer = 0
    let recheckTimer = 0

    const aimAt = (element) => {
      const next = describe(element)
      setTarget((current) => (current.kind === next.kind && current.label === next.label ? current : next))
    }

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const { clientX, clientY, timeStamp } = event
      x.set(clientX)
      y.set(clientY)
      setIsVisible(true)
      setIsIdle(false)
      aimAt(event.target)
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => setIsIdle(true), IDLE_AFTER_MS)

      if (last) {
        const dt = (timeStamp - last.time) / 1000
        if (dt > 0) {
          vx = vx * VELOCITY_SMOOTHING + ((clientX - last.x) / dt) * (1 - VELOCITY_SMOOTHING)
          vy = vy * VELOCITY_SMOOTHING + ((clientY - last.y) / dt) * (1 - VELOCITY_SMOOTHING)
        }
      }
      last = { x: clientX, y: clientY, time: timeStamp }

      if (!shouldReduceMotion) {
        flightX.set(clamp(vx * FLIGHT_PER_PX_S))
        flightY.set(clamp(-vy * FLIGHT_PER_PX_S))
        clearTimeout(stopTimer)
        stopTimer = setTimeout(() => {
          flightX.set(0)
          flightY.set(0)
        }, STOP_AFTER_MS)
      }

      const { hotspot, emitter } = artRef.current
      trailRef.current?.move(clientX - hotspot[0] + emitter[0], clientY - hotspot[1] + emitter[1], vx, vy)
    }

    // The page can scroll away from under a mouse that isn't moving.
    const handleScroll = () => {
      if (!last || recheckTimer) return
      recheckTimer = setTimeout(() => {
        recheckTimer = 0
        if (last) aimAt(document.elementFromPoint(last.x, last.y))
      }, RECHECK_MS)
    }

    const handleDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      setIsPressed(true)
      setIsIdle(false)
      trailRef.current?.burst(event.clientX, event.clientY)
    }
    const handleUp = () => setIsPressed(false)
    const handleLeave = () => {
      setIsVisible(false)
      setIsPressed(false)
      last = null
    }
    const handleEnter = () => setIsVisible(true)

    const root = document.documentElement
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    window.addEventListener('pointerup', handleUp, { passive: true })
    window.addEventListener('pointercancel', handleUp, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('blur', handleLeave)
    root.addEventListener('mouseleave', handleLeave)
    root.addEventListener('mouseenter', handleEnter)

    return () => {
      clearTimeout(stopTimer)
      clearTimeout(idleTimer)
      clearTimeout(recheckTimer)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('blur', handleLeave)
      root.removeEventListener('mouseleave', handleLeave)
      root.removeEventListener('mouseenter', handleEnter)
    }
  }, [x, y, flightX, flightY, trailRef, artRef, shouldReduceMotion])

  return { x, y, flightX, flightY, isVisible, isPressed, isIdle: isIdle && isVisible, target }
}
