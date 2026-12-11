import { useEffect, useId, useMemo, useState } from 'react'
import { createDisplacementMap } from './refraction'

/**
 * Measures `node` and builds the refraction map for its exact size.
 * Regenerates only when the rounded pixel size changes (transforms such as a
 * press scale don't affect offsetWidth/Height, so they never trigger it).
 *
 * @returns {{ filterId: string, size: { width: number, height: number } | null,
 *   map: { url: string, scale: number } | null }}
 */
export function useGlassFilter(node, { enabled, radius, bezel, thickness, ior, profile, magnify }) {
  const reactId = useId()
  const filterId = `glass-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [size, setSize] = useState(null)

  useEffect(() => {
    if (!enabled || !node) return undefined

    let frame = 0
    const measure = () => {
      frame = 0
      const width = Math.round(node.offsetWidth)
      const height = Math.round(node.offsetHeight)
      setSize((previous) =>
        previous && previous.width === width && previous.height === height ? previous : { width, height },
      )
    }

    // ResizeObserver fires once on observe, which covers the initial measurement.
    const observer = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(measure)
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [enabled, node])

  const map = useMemo(() => {
    if (!enabled || !size || size.width < 2 || size.height < 2) return null
    return createDisplacementMap({ ...size, radius, bezel, thickness, ior, profile, magnify })
  }, [enabled, size, radius, bezel, thickness, ior, profile, magnify])

  return { filterId, size, map }
}
