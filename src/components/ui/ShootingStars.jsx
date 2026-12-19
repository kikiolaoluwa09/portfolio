import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useIntro } from '../../intro/useIntro'
import { useTheme } from '../../theme/useTheme'
import { createConstellations } from './sky/constellations'
import { createMeteors } from './sky/meteors'
import { createStars, drawStars } from './sky/stars'

// Longest step a frame may take, so nothing leaps after the browser has been busy.
const MAX_FRAME_S = 0.1

/**
 * Dark mode's sky on one canvas, over the flat page colour: drifting stars, now and then a
 * shooting star, and faint constellations in the margins. Reduced motion draws still stars only.
 */
export default function ShootingStars() {
  const { isDark } = useTheme()
  // The loading screen covers the sky and needs the frames for its own launch.
  const { hasEntered } = useIntro()
  const shouldReduceMotion = useReducedMotion()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!isDark || !hasEntered) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let scrollY = window.scrollY
    let stars = createStars(width, height)
    const meteors = createMeteors()
    const constellations = createConstellations()
    let rafId = 0
    let lastTimestamp = 0
    let hasSize = false

    const resize = () => {
      const isNewWidth = window.innerWidth !== width
      // A phone's address bar sliding away resizes the window on every scroll. Keep the taller
      // canvas then, and keep the stars where they are, or the whole sky would jump.
      if (hasSize && !isNewWidth && window.innerHeight <= height) return
      hasSize = true
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (isNewWidth) {
        stars = createStars(width, height)
        constellations.reset()
      }

      if (shouldReduceMotion) {
        ctx.clearRect(0, 0, width, height)
        drawStars(ctx, stars, { width, height, scrollY, dtSec: 0, elapsedSec: null })
      }
    }

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', handleScroll, { passive: true })

    if (shouldReduceMotion) {
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('scroll', handleScroll)
      }
    }

    const renderFrame = (timestamp) => {
      if (document.hidden) {
        lastTimestamp = 0
        return
      }

      if (!lastTimestamp) lastTimestamp = timestamp
      const dtSec = Math.min((timestamp - lastTimestamp) / 1000, MAX_FRAME_S)
      lastTimestamp = timestamp

      ctx.clearRect(0, 0, width, height)
      const view = { width, height, scrollY, dtSec, elapsedSec: timestamp / 1000 }
      drawStars(ctx, stars, view)
      constellations.frame(ctx, view)
      meteors.frame(ctx, view)

      rafId = window.requestAnimationFrame(renderFrame)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId)
        lastTimestamp = 0
      } else {
        lastTimestamp = 0
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [isDark, hasEntered, shouldReduceMotion])

  if (!isDark) return null

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
