import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../../theme/useTheme'

const STAR_TINTS = [
  '255, 255, 255',
  '224, 238, 255',
  '255, 245, 228',
]

const METEOR_TINTS = [
  { head: '255, 255, 255', tail: '186, 230, 253' },
  { head: '255, 255, 255', tail: '199, 210, 254' },
  { head: '255, 252, 240', tail: '253, 230, 138' },
]

const CONFIG = {
  starDensity: 1 / 9500,
  minStars: 55,
  maxStars: 190,
  maxMeteors: 7,
  initialMeteors: 3,
  spawnMinMs: 260,
  spawnMaxMs: 820,
}

const rand = (min, max) => min + Math.random() * (max - min)
const pick = (items) => items[Math.floor(Math.random() * items.length)]
const wrap = (value, max) => ((value % max) + max) % max

function createStars(width, height) {
  const count = Math.min(
    CONFIG.maxStars,
    Math.max(CONFIG.minStars, Math.floor(width * height * CONFIG.starDensity)),
  )

  return Array.from({ length: count }, () => {
    const depth = rand(0.35, 1.35)
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: rand(9, 24) * depth,
      vy: rand(4, 15) * depth,
      depth,
      radius: rand(0.55, 1.55) * (0.75 + depth * 0.25),
      alpha: rand(0.22, 0.65),
      twinkleSpeed: rand(0.9, 2.5),
      twinklePhase: Math.random() * Math.PI * 2,
      sparkle: depth > 1.15 && Math.random() < 0.28,
      tint: pick(STAR_TINTS),
    }
  })
}

function createMeteor(width, height) {
  const fromLeft = Math.random() < 0.72
  const angle = fromLeft ? rand(0.34, 0.66) : Math.PI - rand(0.34, 0.66)
  const speed = rand(620, 1050)
  const startX = fromLeft ? rand(-width * 0.12, width * 0.72) : rand(width * 0.28, width * 1.12)
  const startY = rand(-height * 0.08, height * 0.42)

  return {
    x: startX,
    y: startY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: rand(110, 210),
    radius: rand(1.1, 2.0),
    life: 0,
    maxLife: rand(0.7, 1.3),
    maxAlpha: rand(0.68, 0.96),
    tint: pick(METEOR_TINTS),
  }
}

function drawStars(ctx, stars, width, height, dtSec, elapsedSec, scrollY, staticOnly) {
  for (const star of stars) {
    if (!staticOnly) {
      star.x = wrap(star.x + star.vx * dtSec, width)
      star.y = wrap(star.y + star.vy * dtSec, height)
    }

    const drawY = wrap(star.y - scrollY * star.depth * 0.06, height)
    const twinkle = staticOnly ? 1 : 0.68 + 0.32 * Math.sin(elapsedSec * star.twinkleSpeed + star.twinklePhase)
    const alpha = (star.alpha * twinkle).toFixed(3)

    ctx.fillStyle = `rgba(${star.tint}, ${alpha})`
    ctx.beginPath()
    ctx.arc(star.x, drawY, star.radius, 0, Math.PI * 2)
    ctx.fill()

    if (star.sparkle && twinkle > 0.85) {
      const flare = star.radius * 3.1
      ctx.strokeStyle = `rgba(${star.tint}, ${(Number(alpha) * 0.45).toFixed(3)})`
      ctx.lineWidth = 0.75
      ctx.beginPath()
      ctx.moveTo(star.x - flare, drawY)
      ctx.lineTo(star.x + flare, drawY)
      ctx.moveTo(star.x, drawY - flare)
      ctx.lineTo(star.x, drawY + flare)
      ctx.stroke()
    }
  }
}

function drawMeteor(ctx, meteor) {
  const progress = meteor.life / meteor.maxLife
  const envelope = progress < 0.18 ? progress / 0.18 : Math.max(0, 1 - (progress - 0.18) / 0.82)
  const alpha = meteor.maxAlpha * envelope * envelope
  if (alpha <= 0.01) return

  const speed = Math.hypot(meteor.vx, meteor.vy)
  const dirX = meteor.vx / speed
  const dirY = meteor.vy / speed
  const perpX = -dirY
  const perpY = dirX

  const tailLen = meteor.length * (0.65 + 0.35 * envelope)
  const tailX = meteor.x - dirX * tailLen
  const tailY = meteor.y - dirY * tailLen

  // Tapered meteor trail
  const gradient = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y)
  gradient.addColorStop(0, `rgba(${meteor.tint.tail}, 0)`)
  gradient.addColorStop(0.55, `rgba(${meteor.tint.tail}, ${(alpha * 0.32).toFixed(3)})`)
  gradient.addColorStop(1, `rgba(${meteor.tint.head}, ${alpha.toFixed(3)})`)

  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.moveTo(tailX, tailY)
  ctx.lineTo(meteor.x + perpX * meteor.radius, meteor.y + perpY * meteor.radius)
  ctx.lineTo(meteor.x - perpX * meteor.radius, meteor.y - perpY * meteor.radius)
  ctx.closePath()
  ctx.fill()

  // Soft radial glow around the meteor head
  const glowRadius = meteor.radius * 4.5
  const glow = ctx.createRadialGradient(meteor.x, meteor.y, 0, meteor.x, meteor.y, glowRadius)
  glow.addColorStop(0, `rgba(${meteor.tint.head}, ${(alpha * 0.85).toFixed(3)})`)
  glow.addColorStop(0.35, `rgba(${meteor.tint.tail}, ${(alpha * 0.3).toFixed(3)})`)
  glow.addColorStop(1, `rgba(${meteor.tint.tail}, 0)`)

  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(meteor.x, meteor.y, glowRadius, 0, Math.PI * 2)
  ctx.fill()
}

/** Animated dark-mode night sky with parallax drifting stars and tapered shooting meteors. */
export default function ShootingStars() {
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!isDark) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let scrollY = window.scrollY
    let stars = createStars(width, height)
    let meteors = shouldReduceMotion
      ? []
      : Array.from({ length: CONFIG.initialMeteors }, () => createMeteor(width, height))
    let nextSpawnMs = rand(CONFIG.spawnMinMs, CONFIG.spawnMaxMs)
    let rafId = 0
    let lastTimestamp = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = createStars(width, height)

      if (shouldReduceMotion) {
        ctx.clearRect(0, 0, width, height)
        drawStars(ctx, stars, width, height, 0, 0, scrollY, true)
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
      const dtSec = Math.min((timestamp - lastTimestamp) / 1000, 0.1)
      lastTimestamp = timestamp

      ctx.clearRect(0, 0, width, height)
      drawStars(ctx, stars, width, height, dtSec, timestamp / 1000, scrollY, false)

      nextSpawnMs -= dtSec * 1000
      if (nextSpawnMs <= 0 && meteors.length < CONFIG.maxMeteors) {
        meteors.push(createMeteor(width, height))
        nextSpawnMs = rand(CONFIG.spawnMinMs, CONFIG.spawnMaxMs)
      }

      const active = []
      for (const meteor of meteors) {
        meteor.life += dtSec
        meteor.x += meteor.vx * dtSec
        meteor.y += meteor.vy * dtSec

        const inBounds =
          meteor.x > -meteor.length &&
          meteor.x < width + meteor.length &&
          meteor.y < height + meteor.length

        if (meteor.life < meteor.maxLife && inBounds) {
          drawMeteor(ctx, meteor)
          active.push(meteor)
        }
      }
      meteors = active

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
  }, [isDark, shouldReduceMotion])

  if (!isDark) return null

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
