import { pick, rand } from './random'

// Points are in a 1 x 1 box; lines are drawn in the order listed.
const SHAPES = [
  {
    name: 'rocket',
    points: [[0.5, 0], [0.34, 0.3], [0.66, 0.3], [0.34, 0.72], [0.66, 0.72], [0.14, 0.95], [0.86, 0.95], [0.5, 0.42]],
    lines: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6]],
  },
  {
    name: 'paper plane',
    points: [[1, 0.1], [0, 0.38], [0.42, 0.58], [0.52, 1]],
    lines: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 0]],
  },
  {
    name: 'code',
    points: [[0.26, 0.2], [0, 0.5], [0.26, 0.8], [0.58, 0.1], [0.42, 0.9], [0.74, 0.2], [1, 0.5], [0.74, 0.8]],
    lines: [[0, 1], [1, 2], [3, 4], [5, 6], [6, 7]],
  },
  {
    name: 'playing card',
    points: [[0.25, 0.05], [0.85, 0.18], [0.7, 0.97], [0.1, 0.84], [0.475, 0.51]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
  {
    name: 'letter K',
    points: [[0.2, 0], [0.2, 0.5], [0.2, 1], [0.8, 0], [0.8, 1]],
    lines: [[0, 1], [1, 2], [1, 3], [1, 4]],
  },
]

const COLOR = 'rgb(226 236 250)'
const LINE_ALPHA = 0.16
const STAR_ALPHA = 0.6
const STAR_RADIUS = 1.3
const FIRST_GAP_S = 4
const GAP_S = [8, 13]
const DRAW_S = 2.8
const HOLD_S = 4.5
const FADE_S = 2.2
const LIFE_S = DRAW_S + HOLD_S + FADE_S
const MAX_TILT = 0.22
const PHONE_WIDTH = 640
const SCROLL_PARALLAX = 0.05

const clamp01 = (value) => Math.max(0, Math.min(1, value))
const easeOut = (value) => 1 - (1 - value) ** 3

/** A new constellation in the left or right margin, away from the middle where people read. */
function createConstellation(width, height, lastName) {
  const { name, points, lines } = pick(SHAPES.filter((shape) => shape.name !== lastName))
  const size = width < PHONE_WIDTH ? rand(80, 105) : rand(120, 180)
  const inset = rand(0.03, width < PHONE_WIDTH ? 0.08 : 0.12) * width
  const left = Math.random() < 0.5 ? inset : width - inset - size
  const top = rand(0.15, 0.62) * height
  const tilt = rand(-MAX_TILT, MAX_TILT)
  const cos = Math.cos(tilt) * size
  const sin = Math.sin(tilt) * size

  return {
    name,
    lines,
    age: 0,
    points: points.map(([x, y]) => ({
      x: left + size / 2 + (x - 0.5) * cos - (y - 0.5) * sin,
      y: top + size / 2 + (x - 0.5) * sin + (y - 0.5) * cos,
    })),
  }
}

function drawConstellation(ctx, { points, lines, age }, scrollY) {
  const fade = 1 - clamp01((age - DRAW_S - HOLD_S) / FADE_S)
  const drawn = clamp01(age / DRAW_S) * lines.length
  const shiftY = -scrollY * SCROLL_PARALLAX

  ctx.fillStyle = COLOR
  ctx.globalAlpha = STAR_ALPHA * fade * clamp01(age / (DRAW_S / 3))
  for (const { x, y } of points) {
    ctx.beginPath()
    ctx.arc(x, y + shiftY, STAR_RADIUS, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.strokeStyle = COLOR
  ctx.lineWidth = 1
  ctx.globalAlpha = LINE_ALPHA * fade
  ctx.beginPath()
  lines.forEach(([from, to], index) => {
    const reach = easeOut(clamp01(drawn - index))
    if (reach === 0) return
    const start = points[from]
    const end = points[to]
    ctx.moveTo(start.x, start.y + shiftY)
    ctx.lineTo(start.x + (end.x - start.x) * reach, start.y + (end.y - start.y) * reach + shiftY)
  })
  ctx.stroke()
  ctx.globalAlpha = 1
}

/**
 * Faint constellations, one at a time with a long pause between them: its stars come up, the
 * lines join them, and it fades out again. Call `frame` once per animation frame.
 */
export function createConstellations() {
  let current = null
  let lastName = null
  let waitSec = FIRST_GAP_S

  return {
    frame(ctx, { width, height, scrollY, dtSec }) {
      if (!current) {
        waitSec -= dtSec
        if (waitSec > 0) return
        current = createConstellation(width, height, lastName)
        // Placed where it can be seen at this scroll position.
        for (const point of current.points) point.y += scrollY * SCROLL_PARALLAX
        lastName = current.name
      }
      current.age += dtSec
      if (current.age < LIFE_S) {
        drawConstellation(ctx, current, scrollY)
        return
      }
      current = null
      waitSec = rand(...GAP_S)
    },
    /** Drops the one on show: after a resize it could be off screen or in the way. */
    reset() {
      current = null
      waitSec = FIRST_GAP_S
    },
  }
}
