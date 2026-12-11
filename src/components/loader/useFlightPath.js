import { useAnimationFrame, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { CRUISE_POSE, evaluateFlightPath, FLIGHT_PATHS } from './flightPaths'

const HEADING_SPRING = { stiffness: 260, damping: 26 }
const INITIAL_CRUISE_SECONDS = 0.75
const STORAGE_KEY = 'loaderFlightPathIndex'

/** Picks the next glide in rotation across page loads. */
function selectFlightPathForLoad() {
  let index = 0
  try {
    const stored = Number.parseInt(localStorage.getItem(STORAGE_KEY) ?? '', 10)
    if (!Number.isNaN(stored)) {
      index = (stored + 1) % FLIGHT_PATHS.length
    }
    localStorage.setItem(STORAGE_KEY, String(index))
  } catch {
    index = Math.floor(Math.random() * FLIGHT_PATHS.length)
  }
  return FLIGHT_PATHS[index]
}

/**
 * Drives the loader vehicle for a single page load:
 * brief initial cruise → one chosen glide (once) → settled cruise.
 * Once settled, frame updates stop mutating motion values to avoid idle CPU/GPU work.
 */
export function useFlightPath({ enabled, active }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const z = useMotionValue(1)
  const heading = useMotionValue(0)
  const rotate = useSpring(heading, HEADING_SPRING)

  const scale = useTransform(z, [-1, 1], [0.82, 1.06])
  const opacity = useTransform(z, [-1, 1], [0.7, 1])
  const zIndex = useTransform(z, (depth) => (depth >= 0 ? 3 : 1))

  const flight = useRef({
    flightPath: null,
    phase: 'init', // 'init' | 'cruise' | 'glide' | 'settled'
    start: 0,
  })
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useAnimationFrame((time) => {
    if (!enabled) return
    const state = flight.current
    if (state.phase === 'settled') return

    const now = time / 1000

    if (state.phase === 'init') {
      state.flightPath = selectFlightPathForLoad()
      state.phase = 'cruise'
      state.start = now
      return
    }

    if (state.phase === 'cruise') {
      if (now - state.start >= INITIAL_CRUISE_SECONDS) {
        if (!activeRef.current) {
          state.phase = 'settled'
          return
        }
        state.phase = 'glide'
        state.start = now
      }
      return
    }

    const t = (now - state.start) / state.flightPath.duration
    if (t >= 1) {
      x.set(CRUISE_POSE.x)
      y.set(CRUISE_POSE.y)
      z.set(CRUISE_POSE.z)
      heading.set(CRUISE_POSE.heading)
      state.phase = 'settled'
      return
    }

    const pose = evaluateFlightPath(state.flightPath, t)
    x.set(pose.x)
    y.set(pose.y)
    z.set(pose.z)
    heading.set(pose.heading)
  })

  return { x, y, rotate, scale, opacity, zIndex }
}
