import { pick, rand, wrap } from './random'

const TINTS = ['rgb(255 255 255)', 'rgb(224 238 255)', 'rgb(255 245 228)']
const DENSITY = 1 / 6500
const MIN_STARS = 70
const MAX_STARS = 220
const SCROLL_PARALLAX = 0.06

// Mostly faint dust, some ordinary stars and a handful of bright ones: the uneven mix is what
// makes it read as a real sky. `share` adds up to 1.
const KINDS = [
  { share: 0.66, radius: [0.35, 0.7], alpha: [0.16, 0.4], depth: [0.3, 0.6], hasTwinkle: false, hasSparkle: false },
  { share: 0.27, radius: [0.8, 1.2], alpha: [0.38, 0.68], depth: [0.6, 1], hasTwinkle: true, hasSparkle: false },
  { share: 0.07, radius: [1.4, 1.95], alpha: [0.72, 0.95], depth: [1, 1.35], hasTwinkle: true, hasSparkle: true },
]

function pickKind() {
  let roll = Math.random()
  return KINDS.find(({ share }) => (roll -= share) < 0) ?? KINDS[0]
}

/** Stars scattered over the screen, about as many as its area calls for; `share` thins them out. */
export function createStars(width, height, share = 1) {
  const count = Math.round(share * Math.min(MAX_STARS, Math.max(MIN_STARS, Math.floor(width * height * DENSITY))))

  return Array.from({ length: count }, () => {
    const { radius, alpha, depth: depthRange, hasTwinkle, hasSparkle } = pickKind()
    const depth = rand(...depthRange)
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: rand(4, 10) * depth,
      vy: rand(2, 6) * depth,
      depth,
      radius: rand(...radius),
      alpha: rand(...alpha),
      twinkleSpeed: rand(0.6, 1.8),
      twinklePhase: Math.random() * Math.PI * 2,
      hasTwinkle,
      hasSparkle,
      tint: pick(TINTS),
    }
  })
}

/**
 * Moves and draws every star. With `elapsedSec` null they don't twinkle.
 * Brightness goes through `globalAlpha`, so no colour string is built per star per frame.
 */
export function drawStars(ctx, stars, { width, height, scrollY, dtSec, elapsedSec }) {
  for (const star of stars) {
    star.x = wrap(star.x + star.vx * dtSec, width)
    star.y = wrap(star.y + star.vy * dtSec, height)

    const y = wrap(star.y - scrollY * star.depth * SCROLL_PARALLAX, height)
    const twinkle =
      star.hasTwinkle && elapsedSec !== null ? 0.68 + 0.32 * Math.sin(elapsedSec * star.twinkleSpeed + star.twinklePhase) : 1

    ctx.globalAlpha = star.alpha * twinkle
    ctx.fillStyle = star.tint
    if (!star.hasTwinkle) {
      // Dust is too small for its corners to show, and squares are far cheaper than arcs.
      ctx.fillRect(star.x - star.radius, y - star.radius, star.radius * 2, star.radius * 2)
      continue
    }
    ctx.beginPath()
    ctx.arc(star.x, y, star.radius, 0, Math.PI * 2)
    ctx.fill()

    if (star.hasSparkle) {
      // The cross grows and fades with the twinkle, so it never switches on or off.
      const flare = star.radius * (1.4 + 2.4 * twinkle)
      ctx.globalAlpha = star.alpha * twinkle * 0.4
      ctx.strokeStyle = star.tint
      ctx.lineWidth = 0.75
      ctx.beginPath()
      ctx.moveTo(star.x - flare, y)
      ctx.lineTo(star.x + flare, y)
      ctx.moveTo(star.x, y - flare)
      ctx.lineTo(star.x, y + flare)
      ctx.stroke()
    }
  }
  ctx.globalAlpha = 1
}
