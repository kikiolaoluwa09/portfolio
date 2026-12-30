import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useIsLite } from '../../hooks/useIsLite'

// Compiling shaders and building reflections blocks the page for a moment, so it waits until the
// loader's exit and the Hero's entrance are over.
const START_DELAY_MS = 2800
// Later starts (the other theme's character) only let the theme switch finish.
const RESTART_DELAY_MS = 600
const LITE_OPTIONS = { fps: 30, maxPixelRatio: 1 }

let hasStartedOnce = false

/**
 * Loads three.js on demand and draws the 3D astronaut, pilot or paper plane (`options.character`) into `hostRef`'s element. `stage` is null
 * until the first frame is drawn. `hasFailed` means there will be none (no WebGL, a lost context
 * or a failed download), so the caller should show the drawn version instead.
 *
 * @param {object} options for `createAstronautStage` or `createPlaneStage`; must be stable, as a change rebuilds it
 * @param {boolean} isEnabled
 */
export function useAstronautStage(options, isEnabled) {
  const isStill = Boolean(useReducedMotion())
  const isLite = useIsLite()
  const hostRef = useRef(null)
  const [stage, setStage] = useState(null)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    if (!isEnabled) return undefined
    let isCurrent = true
    let current = null

    const stop = () => {
      current?.destroy()
      current = null
      setStage(null)
    }
    const fail = (reason) => {
      if (!isCurrent) return
      console.warn('[astronaut] 3D is unavailable; using the drawn version', reason)
      stop()
      setHasFailed(true)
    }

    const start = async () => {
      try {
        const createStage =
          options.character === 'plane'
            ? (await import('../cursor/planeStage')).createPlaneStage
            : (await import('./stage')).createAstronautStage
        if (!isCurrent) return
        current = createStage(hostRef.current, {
          ...options,
          ...(isLite && LITE_OPTIONS),
          isStill,
          onLost: () => fail('WebGL context lost'),
        })
        hasStartedOnce = true
        setStage(current)
      } catch (error) {
        fail(error)
      }
    }
    const timer = setTimeout(start, hasStartedOnce ? RESTART_DELAY_MS : START_DELAY_MS)

    return () => {
      isCurrent = false
      clearTimeout(timer)
      stop()
    }
  }, [options, isEnabled, isStill, isLite])

  return { hostRef, stage, hasFailed, isStill }
}
