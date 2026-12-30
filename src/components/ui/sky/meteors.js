import { pick, rand } from './random'

const TINTS = [
  { head: '255, 255, 255', tail: '186, 230, 253' },
  { head: '255, 255, 255', tail: '214, 226, 240' },
]
const FIRST_GAP_S = [3, 5]
const GAP_S = [6, 11]

function createMeteor(width, height) {
  const fromLeft = Math.random() < 0.72
  const angle = fromLeft ? rand(0.34, 0.66) : Math.PI - rand(0.34, 0.66)
  const speed = rand(480, 760)

  return {
    x: fromLeft ? rand(-width * 0.12, width * 0.72) : rand(width * 0.28, width * 1.12),
    y: rand(-height * 0.08, height * 0.42),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: rand(110, 210),
    radius: rand(1, 1.7),
    life: 0,
    maxLife: rand(1, 1.6),
    maxAlpha: rand(0.55, 0.85),
    tint: pick(TINTS),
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

  // Lightweight head glow (avoids per-frame radial gradient allocation)
  ctx.fillStyle = `rgba(${meteor.tint.tail}, ${(alpha * 0.25).toFixed(3)})`
  ctx.beginPath()
  ctx.arc(meteor.x, meteor.y, meteor.radius * 3.2, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = `rgba(${meteor.tint.head}, ${(alpha * 0.9).toFixed(3)})`
  ctx.beginPath()
  ctx.arc(meteor.x, meteor.y, meteor.radius * 1.15, 0, Math.PI * 2)
  ctx.fill()
}

/** Shooting stars, one at a time and seconds apart, so each is a small surprise. */
export function createMeteors() {
  let meteor = null
  let waitSec = rand(...FIRST_GAP_S)

  return {
    isFlying: () => meteor !== null,
    frame(ctx, { width, height, dtSec }) {
      if (!meteor) {
        waitSec -= dtSec
        if (waitSec > 0) return
        meteor = createMeteor(width, height)
      }
      meteor.life += dtSec
      meteor.x += meteor.vx * dtSec
      meteor.y += meteor.vy * dtSec
      if (meteor.life < meteor.maxLife) {
        drawMeteor(ctx, meteor)
        return
      }
      meteor = null
      waitSec = rand(...GAP_S)
    },
  }
}
