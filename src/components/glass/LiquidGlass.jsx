import { useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion'
import { Fragment, useMemo, useState } from 'react'
import { cn } from '../../lib/cn'
import { mergeRefs } from '../../lib/mergeRefs'
import { supportsRefraction } from './supportsRefraction'
import { useGlassFilter } from './useGlassFilter'

// Light angle in conic-gradient terms (0deg = up). -45deg = top-left light.
const REST_LIGHT_DEG = -45
const LIGHT_SPRING = { stiffness: 140, damping: 22 }

// Kept tiny so the glass reads as clear, not frosted.
const CLARITY_BLUR = 0.4

// Each colour channel bends slightly more than the last → faint dispersion fringe.
const CHANNELS = [
  { key: 'r', factor: 1, matrix: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { key: 'g', factor: 1.03, matrix: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { key: 'b', factor: 1.06, matrix: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' },
]

/** Shortest-path target so the spring never spins the long way round (e.g. 170° → -170°). */
function nearestAngle(current, target) {
  const delta = ((((target - current) % 360) + 540) % 360) - 180
  return current + delta
}

function RefractionFilter({ id, size, map, aberration }) {
  const { width, height } = size

  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute">
      <filter
        id={id}
        x="0"
        y="0"
        width={width}
        height={height}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={map.url} x="0" y="0" width={width} height={height} preserveAspectRatio="none" result="map" />
        <feGaussianBlur in="SourceGraphic" stdDeviation={CLARITY_BLUR} result="source" />
        {aberration ? (
          <>
            {CHANNELS.map(({ key, factor, matrix }) => (
              <Fragment key={key}>
                <feDisplacementMap
                  in="source"
                  in2="map"
                  scale={map.scale * factor}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result={`displaced-${key}`}
                />
                <feColorMatrix in={`displaced-${key}`} type="matrix" values={matrix} result={`channel-${key}`} />
              </Fragment>
            ))}
            <feBlend in="channel-r" in2="channel-g" mode="screen" result="channel-rg" />
            <feBlend in="channel-rg" in2="channel-b" mode="screen" />
          </>
        ) : (
          <feDisplacementMap in="source" in2="map" scale={map.scale} xChannelSelector="R" yChannelSelector="G" />
        )}
      </filter>
    </svg>
  )
}

/**
 * Clear, refractive, glossy glass surface.
 *
 * - Refraction (Chromium): the backdrop is bent at the rim by an SVG displacement
 *   map generated for this element's exact size, with slight chromatic aberration.
 * - Reflection (all browsers): a specular rim ring, glossy top sheen, inner edge
 *   shading and drop shadow (see `.liquid-glass*` in index.css).
 * - The rim highlight turns toward the mouse; it rests top-left otherwise.
 *
 * Theme is handled by CSS (`.dark`). Avoid putting it on elements that resize
 * every frame: each new size generates a new map.
 *
 * @param {{ as?: 'div' | 'button' | 'a' | 'span', radius?: number | 'pill',
 *   bezel?: number, thickness?: number, ior?: number, aberration?: boolean,
 *   interactive?: boolean }} props
 */
export default function LiquidGlass({
  as: Component = 'div',
  ref,
  radius = 'pill',
  bezel = 14,
  thickness = 12,
  ior = 1.5,
  aberration = true,
  interactive = true,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const [node, setNode] = useState(null)
  const mergedRef = useMemo(() => mergeRefs(ref, setNode), [ref])

  const canRefract = supportsRefraction()
  const { filterId, size, map } = useGlassFilter(node, {
    enabled: canRefract,
    radius,
    bezel,
    thickness,
    ior,
  })
  const isRefracting = Boolean(canRefract && map && size)

  // Pointer-driven light, written straight to a CSS variable (no re-renders).
  const lightAngle = useSpring(REST_LIGHT_DEG, LIGHT_SPRING)
  useMotionValueEvent(lightAngle, 'change', (deg) => node?.style.setProperty('--glass-light', `${deg}deg`))
  const tracksLight = interactive && !shouldReduceMotion

  const handlePointerMove = (event) => {
    onPointerMove?.(event)
    if (!tracksLight || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    // atan2 has 0° pointing right; conic-gradient has 0° pointing up.
    const target = (Math.atan2(dy, dx) * 180) / Math.PI + 90
    lightAngle.set(nearestAngle(lightAngle.get(), target))
  }

  const handlePointerLeave = (event) => {
    onPointerLeave?.(event)
    if (tracksLight) lightAngle.set(nearestAngle(lightAngle.get(), REST_LIGHT_DEG))
  }

  return (
    <Component
      ref={mergedRef}
      className={cn('liquid-glass', !isRefracting && 'liquid-glass-fallback', className)}
      style={{
        borderRadius: radius === 'pill' ? 9999 : radius,
        ...(isRefracting && { backdropFilter: `url(#${filterId}) saturate(1.4) brightness(1.06)` }),
        ...style,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
      <span aria-hidden="true" className="liquid-glass__sheen" />
      <span aria-hidden="true" className="liquid-glass__rim" />
      {isRefracting && <RefractionFilter id={filterId} size={size} map={map} aberration={aberration} />}
    </Component>
  )
}
