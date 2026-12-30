import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useIsLite } from '../../hooks/useIsLite'
import { cn } from '../../lib/cn'
import { useTheme } from '../../theme/useTheme'
import CursorAstronaut from './CursorAstronaut'
import CursorLabel from './CursorLabel'
import CursorPlane from './CursorPlane'
import { ASTRONAUT, DRAG_LABEL, MAX_TILT_DEG, PAPER_PLANE } from './cursorSpecs'
import { createTrail } from './trail'
import { useCursorTracking } from './useCursorTracking'

// The whole cursor only leans a little: its 3D figure does most of the turning.
const LEAN = 0.45
const SCALE_SPRING = { type: 'spring', stiffness: 420, damping: 24 }
// Smaller over text, so it doesn't cover what is being read.
const SCALES = { page: 1, control: 1.14, text: 0.74 }
const PRESSED_SCALE = 0.9
const GLOW_PX = 44

/**
 * Replaces the system cursor on mouse/trackpad devices: a 3D spacewalking astronaut
 * with a thruster air trail (dark) or a 3D paper plane with a dashed pencil trail (light).
 * Touch devices get `AstronautCompanion` instead (this renders nothing).
 */
export default function CustomCursor() {
  const isFinePointer = useFinePointer()
  return isFinePointer ? <CursorLayer /> : null
}

function CursorLayer() {
  const { isDark } = useTheme()
  const shouldReduceMotion = Boolean(useReducedMotion())
  const art = isDark ? ASTRONAUT : PAPER_PLANE
  const Figure = isDark ? CursorAstronaut : CursorPlane

  const canvasRef = useRef(null)
  const isLite = useIsLite()
  const trailRef = useRef(null)
  const artRef = useRef(art)
  const { x, y, flightX, flightY, isVisible, isPressed, isIdle, target } = useCursorTracking({
    trailRef,
    artRef,
    shouldReduceMotion,
  })
  const tilt = useTransform(flightX, (value) => value * MAX_TILT_DEG * LEAN)

  const isHovering = target.kind === 'control'
  const isGrabbing = isPressed && target.label === DRAG_LABEL
  const scale = isPressed && !isGrabbing ? PRESSED_SCALE : SCALES[target.kind]

  useEffect(() => {
    artRef.current = art
  }, [art])

  // Hide the system cursor everywhere (see `.custom-cursor` in index.css).
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('custom-cursor')
    return () => root.classList.remove('custom-cursor')
  }, [])

  // One trail engine per theme; none at all for reduced motion.
  useEffect(() => {
    if (shouldReduceMotion || !canvasRef.current) return undefined
    const trail = createTrail(canvasRef.current, isDark ? 'air' : 'pencil', { isLite })
    if (!trail) return undefined

    trailRef.current = trail
    return () => {
      trail.destroy()
      trailRef.current = null
    }
  }, [isDark, isLite, shouldReduceMotion])

  useEffect(() => {
    trailRef.current?.setVisible(isVisible)
  }, [isVisible, isDark])

  const [hotspotX, hotspotY] = art.hotspot

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-999" />

      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-1000 transition-opacity duration-200 motion-reduce:transition-none',
          isVisible ? 'opacity-100' : 'opacity-0',
        )}
      >
        {/* Offset so the art's hotspot sits exactly on the pointer; tilt and scale pivot around it. */}
        <motion.div
          style={{
            x: -hotspotX,
            y: -hotspotY,
            rotate: tilt,
            originX: hotspotX / art.size,
            originY: hotspotY / art.size,
          }}
          animate={{ scale }}
          transition={shouldReduceMotion ? { duration: 0 } : SCALE_SPRING}
          className="relative"
        >
          {/* A soft light where the click will land. */}
          <motion.span
            initial={false}
            animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            style={{ left: hotspotX - GLOW_PX / 2, top: hotspotY - GLOW_PX / 2, width: GLOW_PX, height: GLOW_PX }}
            className="absolute rounded-full bg-radial from-accent/30 to-transparent to-70% dark:from-sky-200/45"
          />
          <Figure
            isHovering={isHovering}
            isPressed={isPressed}
            isGrabbing={isGrabbing}
            isIdle={isIdle}
            isVisible={isVisible}
            shouldReduceMotion={shouldReduceMotion}
            flightX={flightX}
            flightY={flightY}
          />
        </motion.div>
        <CursorLabel
          label={isPressed ? null : target.label}
          offset={art.label}
          shouldReduceMotion={shouldReduceMotion}
        />
      </motion.div>
    </>
  )
}
