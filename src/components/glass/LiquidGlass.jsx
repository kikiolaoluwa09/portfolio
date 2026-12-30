import { useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion'
import { Fragment, useMemo, useState } from 'react'
import { useIsLite } from '../../hooks/useIsLite'
import { cn } from '../../lib/cn'
import { mergeRefs } from '../../lib/mergeRefs'
import { supportsRefraction } from './supportsRefraction'
import { useGlassFilter } from './useGlassFilter'

// Light angle in conic-gradient terms (0deg = up). -45deg = top-left light.
const REST_LIGHT_DEG = -45
const LIGHT_SPRING = { stiffness: 140, damping: 22 }

// Not a frost: just enough to smooth the jagged pixels that bending leaves behind.
const EDGE_SMOOTHING = 0.25

/**
 * Optical presets. bezel/thickness are px but get capped by the element's size
 * in refraction.js; `dispersion` is how much more each of R/G/B bends.
 */
const PRESETS = {
  subtle: { profile: 'squircle', bezel: 14, thickness: 12, ior: 1.5, magnify: 0, dispersion: [1, 1.03, 1.06] },
  strong: { profile: 'circle', bezel: 24, thickness: 28, ior: 1.5, magnify: 0.06, dispersion: [1, 1.08, 1.16] },
}

// Isolates one colour channel so each can be displaced by a different amount.
const CHANNEL_MATRICES = {
  r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
  g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
  b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
}

/** Shortest-path target so the spring never spins the long way round (e.g. 170° → -170°). */
function nearestAngle(current, target) {
  const delta = ((((target - current) % 360) + 540) % 360) - 180
  return current + delta
}

/** `dispersion` is [r, g, b] scale factors, or null for a single (colour-neutral) pass. */
function RefractionFilter({ id, size, map, dispersion }) {
  const { width, height } = size
  const channels = dispersion && ['r', 'g', 'b'].map((key, index) => ({ key, factor: dispersion[index] }))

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
        <feGaussianBlur in="SourceGraphic" stdDeviation={EDGE_SMOOTHING} result="source" />
        {channels ? (
          <>
            {channels.map(({ key, factor }) => (
              <Fragment key={key}>
                <feDisplacementMap
                  in="source"
                  in2="map"
                  scale={map.scale * factor}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result={`displaced-${key}`}
                />
                <feColorMatrix
                  in={`displaced-${key}`}
                  type="matrix"
                  values={CHANNEL_MATRICES[key]}
                  result={`channel-${key}`}
                />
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
 * - Refraction (Chromium): the backdrop is bent across the rim and slightly
 *   magnified by an SVG displacement map generated for this element's exact
 *   size, with chromatic aberration (a faint rainbow fringe).
 * - Reflection (all browsers): a specular rim ring, glossy top sheen, inner edge
 *   shading and drop shadow (see `.liquid-glass*` in index.css).
 * - The rim highlight turns toward the mouse; it rests top-left otherwise.
 *
 * `strength` picks an optical preset; any explicit optical prop overrides it.
 * Use `aberration={false}` for many or moving elements (1 filter pass instead of 3).
 * Theme is handled by CSS (`.dark`). Avoid putting it on elements that resize
 * every frame: each new size generates a new map.
 *
 * @param {{ as?: import('react').ElementType, radius?: number | 'pill',
 *   strength?: 'strong' | 'subtle', profile?: 'circle' | 'squircle', bezel?: number,
 *   thickness?: number, ior?: number, magnify?: number, aberration?: boolean,
 *   interactive?: boolean, rim?: boolean, sheen?: boolean, refract?: boolean,
 *   keepsRefraction?: boolean }} props. Set `interactive={false}` for a
 *   static surface with no pointer or hover response. `rim={false}` drops the white specular ring and
 *   `sheen={false}` the white gloss wash, for glass with no light-coloured overlay at all.
 *   `refract={false}` pauses the backdrop filter while keeping the map
 *   ready, so it can switch on instantly: use it to run refraction only while a card is hovered.
 *   `keepsRefraction` bends even on weak devices: only for a pane opened on request.
 */
export default function LiquidGlass({
  as: Component = 'div',
  ref,
  radius = 'pill',
  strength = 'strong',
  profile,
  bezel,
  thickness,
  ior,
  magnify,
  aberration = true,
  interactive = true,
  rim = true,
  sheen = true,
  refract = true,
  keepsRefraction = false,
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

  const preset = PRESETS[strength] ?? PRESETS.strong
  // The filter runs again whenever anything moves behind the glass: too much for a weak device.
  const isLite = useIsLite()
  const canRefract = supportsRefraction() && (keepsRefraction || !isLite)
  const { filterId, size, map } = useGlassFilter(node, {
    enabled: canRefract,
    radius,
    profile: profile ?? preset.profile,
    bezel: bezel ?? preset.bezel,
    thickness: thickness ?? preset.thickness,
    ior: ior ?? preset.ior,
    magnify: magnify ?? preset.magnify,
  })
  const isRefracting = Boolean(canRefract && map && size)
  const backdropFilter = isRefracting ? `url(#${filterId}) saturate(1.4) brightness(1.06)` : undefined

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
      data-glass={!refract ? 'idle' : isRefracting ? 'refract' : 'fallback'}
      className={cn(
        'liquid-glass',
        refract && !isRefracting && 'liquid-glass-fallback',
        !interactive && 'liquid-glass-static',
        className,
      )}
      style={{
        borderRadius: radius === 'pill' ? 9999 : radius,
        ...(refract && backdropFilter && { backdropFilter, WebkitBackdropFilter: backdropFilter }),
        ...style,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
      {sheen && <span aria-hidden="true" className="liquid-glass__sheen" />}
      {rim && <span aria-hidden="true" className="liquid-glass__rim" />}
      {isRefracting && (
        <RefractionFilter id={filterId} size={size} map={map} dispersion={aberration && !isLite ? preset.dispersion : null} />
      )}
    </Component>
  )
}
