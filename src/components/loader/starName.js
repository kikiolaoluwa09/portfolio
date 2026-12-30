import { FINALE, mix, smooth, smoother, span } from './timeline'

// "Kuks" as single pen strokes, in a box from (74, 44) to (496, 206).
const STROKES = [
  'M74 44C70 100 70 150 72 204',
  'M168 48C140 90 100 120 76 134C110 140 140 170 176 204',
  'M212 126C206 180 214 206 238 204C262 202 274 170 276 126C274 170 278 200 298 204',
  'M334 44C330 100 330 150 332 204',
  'M396 122C376 144 354 156 336 162C360 164 380 186 404 204',
  'M492 138C470 116 440 126 444 146C448 166 494 160 494 184C494 208 456 212 436 194',
]
const CENTER = { x: 285, y: 124 }
const WIDTH = 470
const HEIGHT = 190
const SAMPLES_PER_STROKE = 48

const AREA_PER_PARTICLE = 430
const MIN_PARTICLES = 1300
const MAX_PARTICLES = 3200
const SKY_STARS = 170
const MAX_DPR = 1.75

// How long one particle takes to reach its letter; the rest of `form` staggers them left to right.
const TRAVEL_S = 0.8
// White stars at night, graphite on paper.
const PALETTE = {
  dark: { fill: '#ffffff', glow: 'rgb(255 255 255 / 0.014)', alpha: 1 },
  light: { fill: '#2b3646', glow: 'rgb(74 85 104 / 0.016)', alpha: 0.85 },
}
// Many faint strokes, so no edge shows between them.
const GLOW_WIDTHS = [26, 23, 20, 17, 14, 11, 8, 5]

/** Roughly normal, within ±1.5. */
const spread = () => Math.random() + Math.random() + Math.random() - 1.5

/** Points along the strokes, evenly spaced, with the direction across the line. */
function traceLetters() {
  const lines = STROKES.map((d) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', d)
    const length = path.getTotalLength()
    const points = Array.from({ length: SAMPLES_PER_STROKE + 1 }, (_, i) =>
      path.getPointAtLength((length * i) / SAMPLES_PER_STROKE),
    )
    return { points, length }
  })
  const total = lines.reduce((sum, line) => sum + line.length, 0)

  return (u) => {
    let distance = u * total
    const line = lines.find((entry) => (distance -= entry.length) <= 0) ?? lines[lines.length - 1]
    const at = Math.max(0, Math.min(0.9999, 1 + distance / line.length)) * SAMPLES_PER_STROKE
    const a = line.points[Math.floor(at)]
    const b = line.points[Math.floor(at) + 1]
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1
    return {
      x: mix(a.x, b.x, at % 1),
      y: mix(a.y, b.y, at % 1),
      acrossX: -(b.y - a.y) / length,
      acrossY: (b.x - a.x) / length,
    }
  }
}

/**
 * The loader's canvas: a quiet night sky while the phone is built, then the phone's light breaking
 * into particles that write "Kuks", and the flight through them into the site.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {boolean} isDark
 */
export function createStarName(canvas, isDark) {
  const ctx = canvas.getContext('2d')
  const palette = isDark ? PALETTE.dark : PALETTE.light
  const letters = traceLetters()
  const glowImage = document.createElement('canvas')
  let width = 0
  let height = 0
  let dpr = 1
  let scale = 1
  let particles = []

  const sky = Array.from({ length: isDark ? SKY_STARS : 0 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.7 + Math.random() ** 5 * 2.2,
    alpha: 0.2 + Math.random() * 0.6,
    depth: 0.2 + Math.random() * 0.8,
  }))

  function createParticles() {
    const count = Math.round(Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, (width * height) / AREA_PER_PARTICLE)))
    const lineSpread = isDark ? 3.4 : 2.6
    particles = Array.from({ length: count }, (_, i) => {
      const u = (i + Math.random()) / count
      const point = letters(u)
      const offset = spread() * (Math.random() < 0.85 ? lineSpread : lineSpread * 3)
      return {
        // Where it leaves the phone, as a share of the phone's size.
        fromX: Math.random() - 0.5,
        fromY: Math.random() - 0.5,
        x: width / 2 + (point.x + point.acrossX * offset - CENTER.x) * scale,
        y: height / 2 + (point.y + point.acrossY * offset - CENTER.y) * scale,
        delay: ((point.x - 74) / 422) * (FINALE.form[1] - FINALE.form[0] - TRAVEL_S),
        bend: (Math.random() - 0.5) * 1.5,
        size: 0.9 + Math.random() ** 4 * 2.6,
        alpha: 0.45 + Math.random() * 0.55,
        beat: Math.random() * 6.3,
        depth: Math.random(),
      }
    })
  }

  function resize() {
    // A phone's address bar changes only the height; keep the picture steady.
    if (window.innerWidth === width && window.innerHeight <= height) return
    width = window.innerWidth
    height = window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    scale = Math.min((width * 0.86) / WIDTH, (height * 0.5) / HEIGHT)
    createParticles()
    paintGlow()
  }

  /** Painted once and then only scaled: stroking the letters every frame is far too slow. */
  function paintGlow() {
    glowImage.width = Math.ceil((WIDTH + GLOW_WIDTHS[0]) * scale)
    glowImage.height = Math.ceil((HEIGHT + GLOW_WIDTHS[0]) * scale)
    const glow = glowImage.getContext('2d')
    glow.translate(glowImage.width / 2, glowImage.height / 2)
    glow.scale(scale, scale)
    glow.translate(-CENTER.x, -CENTER.y)
    glow.lineCap = 'round'
    glow.lineJoin = 'round'
    glow.strokeStyle = palette.glow
    const letterPath = new Path2D(STROKES.join(''))
    for (const lineWidth of GLOW_WIDTHS) {
      glow.lineWidth = lineWidth
      glow.stroke(letterPath)
    }
  }

  /** Draws one speck as seen while the camera is `push` (0..1) of the way through the name. */
  function drawSpeck(x, y, size, depth, push) {
    if (push <= 0) {
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
      return
    }
    const zoom = 1 / (1 - push * (0.5 + depth * 0.48))
    const nearX = width / 2 + (x - width / 2) * zoom
    const nearY = height / 2 + (y - height / 2) * zoom
    if (nearX < -60 || nearX > width + 60 || nearY < -60 || nearY > height + 60) return
    // Streaks lengthen with speed.
    const tail = Math.min(0.12, push * 0.16) * (0.4 + depth)
    const thickness = Math.min(4, size * (0.6 + zoom * 0.4))
    const outX = nearX - width / 2
    const outY = nearY - height / 2
    const distance = Math.hypot(outX, outY) || 1
    // A turned rectangle; thousands of stroked lines a frame cost several times more to paint.
    const cos = (outX / distance) * dpr
    const sin = (outY / distance) * dpr
    ctx.setTransform(cos, sin, -sin, cos, nearX * dpr, nearY * dpr)
    const length = Math.max(thickness, distance * tail)
    ctx.fillRect(-length, -thickness / 2, length, thickness)
  }

  /**
   * @param {number} finale seconds since loading finished, or -1 before that
   * @param {number} time seconds, for the twinkle
   * @param {{ width: number, height: number }} phone its size on screen as it bursts
   */
  function draw(finale, time, phone) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = palette.fill
    const flight = span(finale, ...FINALE.fly)
    const push = flight ** 2
    const visible = 1 - span(flight, 0.6, 1)

    for (const star of sky) {
      ctx.globalAlpha = star.alpha * visible
      drawSpeck(star.x * width, star.y * height, star.size, star.depth, push)
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (finale < FINALE.form[0]) return

    // A soft line of light under the letters holds the specks together as one word.
    const glow = smooth(span(finale, FINALE.form[1] - 0.25, FINALE.form[1] + 0.2)) * (1 - span(flight, 0, 0.35))
    if (glow > 0) {
      const zoom = 1 / (1 - push * 0.74)
      const glowWidth = glowImage.width * zoom
      const glowHeight = glowImage.height * zoom
      ctx.globalAlpha = glow
      ctx.drawImage(glowImage, (width - glowWidth) / 2, (height - glowHeight) / 2, glowWidth, glowHeight)
    }

    const elapsed = finale - FINALE.form[0]
    for (const speck of particles) {
      const t = smoother(span(elapsed, speck.delay, speck.delay + TRAVEL_S))
      const startX = width / 2 + speck.fromX * phone.width
      const startY = height / 2 + speck.fromY * phone.height
      // Curved paths, so the cloud swirls rather than slides.
      const swing = Math.sin(t * Math.PI) * speck.bend * 0.5
      const x = mix(startX, speck.x, t) - (speck.y - startY) * swing
      const y = mix(startY, speck.y, t) + (speck.x - startX) * swing
      const twinkle = isDark ? 0.8 + 0.2 * Math.sin(time * 2.2 + speck.beat) : 1
      ctx.globalAlpha = speck.alpha * palette.alpha * twinkle * visible * span(elapsed, 0, 0.18)
      drawSpeck(x, y, speck.size, speck.depth, push)
    }
    ctx.globalAlpha = 1
  }

  resize()
  return { draw, resize }
}
