import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

/**
 * Loads three.js on demand and draws the 3D astronaut into `hostRef`'s element. `stage` is null
 * until the first frame is drawn. `hasFailed` means there will be none (no WebGL, a lost context
 * or a failed download), so the caller should show the drawn `AstronautArt` instead.
 *
 * @param {object} options for `createAstronautStage`; must be stable, as a change rebuilds it
 * @param {boolean} isEnabled
 */
export function useAstronautStage(options, isEnabled) {
  const isStill = Boolean(useReducedMotion())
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

    import('./stage')
      .then(({ createAstronautStage }) => {
        if (!isCurrent) return
        current = createAstronautStage(hostRef.current, {
          ...options,
          isStill,
          onLost: () => fail('WebGL context lost'),
        })
        setStage(current)
      })
      .catch(fail)

    return () => {
      isCurrent = false
      stop()
    }
  }, [options, isEnabled, isStill])

  return { hostRef, stage, hasFailed, isStill }
}
