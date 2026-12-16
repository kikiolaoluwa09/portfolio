import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { cn } from '../../lib/cn'
import { useTheme } from '../../theme/useTheme'
import { ASTRONAUT, AstronautArt, PAPER_PLANE, PaperPlaneArt } from './CursorArt'
import { createTrail } from './trail'

// What counts as clickable for the hover grow + glow.
const INTERACTIVE = 'a[href], button:not([disabled]), [role="button"], summary, select, label[for]'

const MAX_TILT_DEG = 20
const TILT_PER_PX_S = 0.015 // lean per unit of horizontal speed
const TILT_RESET_MS = 120 // straighten up after the pointer stops
const VELOCITY_SMOOTHING = 0.4 // share of the previous velocity kept each move

const TILT_SPRING = { stiffness: 200, damping: 20 }
const SCALE_SPRING = { type: 'spring', stiffness: 420, damping: 24 }
const HOVER_PING_TRANSITION = { duration: 0.36, ease: 'easeOut' }
const CLICK_RIPPLE_TRANSITION = { duration: 0.42, ease: 'easeOut' }

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

/**
 * Replaces the system cursor on mouse/trackpad devices: a mini astronaut with a
 * jetpack air trail (dark) or a paper plane with a dashed pencil trail (light).
 * Touch devices keep their native behaviour (renders nothing).
 */
export default function CustomCursor() {
  const isFinePointer = useFinePointer()
  return isFinePointer ? <CursorLayer /> : null
}

function CursorLayer() {
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const art = isDark ? ASTRONAUT : PAPER_PLANE

  const canvasRef = useRef(null)
  const trailRef = useRef(null)
  const artRef = useRef(art)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const tilt = useSpring(0, TILT_SPRING)

  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [clickPulse, setClickPulse] = useState(0)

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
    const trail = createTrail(canvasRef.current, isDark ? 'air' : 'pencil')
    if (!trail) return undefined

    trailRef.current = trail
    return () => {
      trail.destroy()
      trailRef.current = null
    }
  }, [isDark, shouldReduceMotion])

  useEffect(() => {
    trailRef.current?.setVisible(isVisible)
  }, [isVisible, isDark])

  useEffect(() => {
    let last = null
    let vx = 0
    let vy = 0
    let resetTimer = 0

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const { clientX, clientY, timeStamp } = event
      x.set(clientX)
      y.set(clientY)
      setIsVisible(true)
      setIsHovering(Boolean(event.target.closest?.(INTERACTIVE)))

      if (last) {
        const dt = (timeStamp - last.time) / 1000
        if (dt > 0) {
          vx = vx * VELOCITY_SMOOTHING + ((clientX - last.x) / dt) * (1 - VELOCITY_SMOOTHING)
          vy = vy * VELOCITY_SMOOTHING + ((clientY - last.y) / dt) * (1 - VELOCITY_SMOOTHING)
        }
      }
      last = { x: clientX, y: clientY, time: timeStamp }

      if (!shouldReduceMotion) {
        tilt.set(clamp(vx * TILT_PER_PX_S, -MAX_TILT_DEG, MAX_TILT_DEG))
        clearTimeout(resetTimer)
        resetTimer = setTimeout(() => tilt.set(0), TILT_RESET_MS)
      }

      const { hotspot, emitter } = artRef.current
      trailRef.current?.move(clientX - hotspot[0] + emitter[0], clientY - hotspot[1] + emitter[1], vx, vy)
    }

    const handleDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      setIsPressed(true)
      if (!shouldReduceMotion) setClickPulse((current) => current + 1)
      trailRef.current?.burst()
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
    root.addEventListener('mouseleave', handleLeave)
    root.addEventListener('mouseenter', handleEnter)
    window.addEventListener('blur', handleLeave)

    return () => {
      clearTimeout(resetTimer)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
      root.removeEventListener('mouseleave', handleLeave)
      root.removeEventListener('mouseenter', handleEnter)
      window.removeEventListener('blur', handleLeave)
    }
  }, [x, y, tilt, shouldReduceMotion])

  const [hotspotX, hotspotY] = art.hotspot
  const scale = isPressed ? 0.88 : isHovering ? 1.18 : 1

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
          <motion.span
            initial={false}
            animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            style={{ left: hotspotX - 18, top: hotspotY - 18 }}
            className={cn(
              'absolute h-9 w-9 rounded-full blur-md',
              isDark ? 'bg-sky-300/35' : 'bg-gray-900/15',
            )}
          />
          <motion.span
            aria-hidden="true"
            animate={
              shouldReduceMotion || !isHovering
                ? { opacity: 0, scale: 0.7 }
                : { opacity: [0, 0.55, 0], scale: [0.7, 1, 1.35] }
            }
            transition={shouldReduceMotion ? { duration: 0 } : HOVER_PING_TRANSITION}
            style={{ left: hotspotX - 11, top: hotspotY - 11 }}
            className={cn(
              'absolute h-[22px] w-[22px] rounded-full border',
              isDark ? 'border-sky-200/80' : 'border-gray-700/50',
            )}
          />
          {clickPulse > 0 && (
            <motion.span
              key={clickPulse}
              initial={{ opacity: 0.75, scale: 0.35 }}
              animate={{ opacity: 0, scale: 2.4 }}
              transition={CLICK_RIPPLE_TRANSITION}
              style={{ left: hotspotX - 15, top: hotspotY - 15 }}
              className={cn(
                'absolute h-[30px] w-[30px] rounded-full border',
                isDark ? 'border-sky-200/90' : 'border-gray-700/65',
              )}
            />
          )}
          <motion.div
            animate={shouldReduceMotion || !isDark ? undefined : { y: [-1, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            className="relative"
          >
            {isDark ? (
              <AstronautArt
                isHovering={isHovering}
                isPressed={isPressed}
                shouldReduceMotion={shouldReduceMotion}
              />
            ) : (
              <PaperPlaneArt
                isHovering={isHovering}
                isPressed={isPressed}
                shouldReduceMotion={shouldReduceMotion}
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  )
}
