// Canvas trail behind the custom cursor. Plain JS (no React) so it can run at
// frame rate without re-rendering anything.
//
// - 'air'    (dark):  soft wisps of air puffed from the astronaut's jetpack,
//                     pushed opposite to the direction of travel; small idle
//                     puffs drift down while hovering in place. Tiny stars drop out of it.
// - 'pencil' (light): a dashed pencil line behind the paper plane that fades.
//
// A press throws sparks from the click point: small stars at night, short pencil strokes on paper.
//
// The animation loop only runs while there is something to draw.

const AIR = {
  maxParticles: 90,
  minSpeed: 30, // px/s before moving emits puffs
  lifeMin: 0.55,
  lifeMax: 0.95,
  drag: 3, // per second, exponential
  idleEveryMs: 160,
}

const PENCIL = {
  maxAge: 0.7, // seconds a point stays visible
  minStep: 3, // px between recorded points
  dash: [5, 5],
  width: 1.6,
  rgb: '74, 85, 104', // graphite
  alpha: 0.7,
}

const SPARK = {
  air: { count: 7, speedMin: 90, speedMax: 210, size: 4.5, life: 0.55, rgb: '226, 244, 255' },
  pencil: { count: 8, speedMin: 110, speedMax: 190, size: 9, life: 0.38, rgb: '10, 102, 194' }, // accent
  drag: 5,
}
const STARDUST_CHANCE = 0.22
// On weak devices: a thinner trail at one canvas pixel per screen pixel.
const LITE = { maxParticles: 28, puffsPerMove: 1, sparkShare: 0.6 }

// Puffs are soft, so one screen pixel per canvas pixel is plenty; pencil lines need to be crisp.
const MAX_PIXEL_RATIO = { air: 1, pencil: 2 }
const PUFF_SPRITE_PX = 64

/** One puff, drawn once and stamped for every particle: cheaper than a new gradient each frame. */
function createPuffSprite() {
  const sprite = document.createElement('canvas')
  sprite.width = PUFF_SPRITE_PX
  sprite.height = PUFF_SPRITE_PX
  const ctx = sprite.getContext('2d')
  const middle = PUFF_SPRITE_PX / 2
  const gradient = ctx.createRadialGradient(middle, middle, 0, middle, middle, middle)
  gradient.addColorStop(0, 'rgba(236, 248, 255, 1)')
  gradient.addColorStop(0.5, 'rgba(165, 216, 243, 0.4)')
  gradient.addColorStop(1, 'rgba(165, 216, 243, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, PUFF_SPRITE_PX, PUFF_SPRITE_PX)
  return sprite
}

const rand = (min, max) => min + Math.random() * (max - min)

/**
 * @param {HTMLCanvasElement} canvas  full-viewport, pointer-events: none
 * @param {'air' | 'pencil'} mode
 * @param {{ isLite?: boolean }} [options]
 * @returns {{ move: (x: number, y: number, vx: number, vy: number) => void,
 *   burst: (x: number, y: number) => void,
 *   setVisible: (visible: boolean) => void, destroy: () => void } | null}
 */
export function createTrail(canvas, mode, { isLite = false } = {}) {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    console.warn('[cursor] 2D canvas is unavailable; disabling the cursor trail')
    return null
  }

  const puff = mode === 'air' ? createPuffSprite() : null
  const maxParticles = isLite ? LITE.maxParticles : AIR.maxParticles
  let width = 0
  let height = 0

  let particles = []
  let points = []
  let sparks = []
  let travelled = 0 // running path length, so pencil dashes stay pinned to the path
  let emitter = null
  let visible = false
  let idleMs = 0
  let frame = 0
  let lastTime = 0

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, isLite ? 1 : MAX_PIXEL_RATIO[mode])
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function spawnPuff(x, y, dirX, dirY, speed, idle) {
    if (particles.length >= maxParticles) particles.shift()
    const spread = rand(-0.6, 0.6)
    // Opposite to travel, fanned sideways.
    const bx = -dirX - dirY * spread
    const by = -dirY + dirX * spread
    const push = idle ? rand(14, 28) : rand(30, 70) + Math.min(speed, 1200) * 0.05
    particles.push({
      x: x + rand(-1.5, 1.5),
      y: y + rand(-1.5, 1.5),
      vx: bx * push,
      vy: by * push,
      radius: idle ? rand(1, 2) : rand(1.5, 3),
      grow: rand(8, 16),
      life: 0,
      maxLife: rand(AIR.lifeMin, AIR.lifeMax),
      alpha: idle ? rand(0.15, 0.25) : rand(0.25, 0.45),
    })
  }

  function spawnSpark(x, y, vx, vy, size, life) {
    sparks.push({ x, y, vx, vy, size, life, age: 0 })
  }

  function drawSparks(dt) {
    const { rgb } = SPARK[mode]
    const drag = Math.exp(-SPARK.drag * dt)
    ctx.fillStyle = `rgb(${rgb})`
    ctx.strokeStyle = `rgb(${rgb})`
    ctx.lineWidth = PENCIL.width
    ctx.lineCap = 'round'
    sparks = sparks.filter((spark) => {
      spark.age += dt
      if (spark.age >= spark.life) return false
      spark.vx *= drag
      spark.vy *= drag
      spark.x += spark.vx * dt
      spark.y += spark.vy * dt
      const left = 1 - spark.age / spark.life
      ctx.globalAlpha = left
      const reach = spark.size * left
      ctx.beginPath()
      if (mode === 'air') {
        // A four-pointed star: a square pinched in at its sides.
        const waist = reach * 0.22
        for (let i = 0; i < 8; i += 1) {
          const radius = i % 2 ? waist : reach
          const angle = (Math.PI / 4) * i
          ctx.lineTo(spark.x + Math.cos(angle) * radius, spark.y + Math.sin(angle) * radius)
        }
        ctx.fill()
      } else {
        const speed = Math.hypot(spark.vx, spark.vy) || 1
        ctx.moveTo(spark.x, spark.y)
        ctx.lineTo(spark.x - (spark.vx / speed) * reach, spark.y - (spark.vy / speed) * reach)
        ctx.stroke()
      }
      return true
    })
    ctx.globalAlpha = 1
  }

  function drawAir(dt) {
    idleMs += dt * 1000
    if (visible && emitter && idleMs >= AIR.idleEveryMs) {
      idleMs = 0
      // Jetpack idling: thrust points down, so the air drifts down.
      spawnPuff(emitter.x, emitter.y, 0, -1, 0, true)
    }

    const drag = Math.exp(-AIR.drag * dt)
    particles = particles.filter((p) => {
      p.life += dt
      if (p.life >= p.maxLife) return false
      p.vx *= drag
      p.vy *= drag
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.radius += p.grow * dt

      const fade = Math.pow(1 - p.life / p.maxLife, 1.5)
      ctx.globalAlpha = p.alpha * fade
      ctx.drawImage(puff, p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2)
      return true
    })
    ctx.globalAlpha = 1
  }

  function drawPencil(dt) {
    points = points.filter((point) => {
      point.age += dt
      return point.age < PENCIL.maxAge
    })

    ctx.lineCap = 'round'
    ctx.setLineDash(PENCIL.dash)
    for (let i = 1; i < points.length; i += 1) {
      const from = points[i - 1]
      const to = points[i]
      const left = 1 - to.age / PENCIL.maxAge
      const a = PENCIL.alpha * left
      // Lighter pressure toward the end of the stroke.
      ctx.lineWidth = PENCIL.width * (0.45 + 0.55 * left)
      ctx.strokeStyle = `rgba(${PENCIL.rgb}, ${a.toFixed(3)})`
      ctx.lineDashOffset = -from.distance
      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
      ctx.stroke()
    }
    ctx.setLineDash([])
  }

  function tick(time) {
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60
    lastTime = time
    ctx.clearRect(0, 0, width, height)

    if (mode === 'air') drawAir(dt)
    else drawPencil(dt)
    drawSparks(dt)

    const busy = particles.length > 0 || points.length > 0 || sparks.length > 0 || (mode === 'air' && visible)
    if (busy) {
      frame = requestAnimationFrame(tick)
    } else {
      frame = 0
      lastTime = 0
    }
  }

  const ensureRunning = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  resize()
  window.addEventListener('resize', resize)

  return {
    move(x, y, vx, vy) {
      emitter = { x, y }
      if (mode === 'air') {
        const speed = Math.hypot(vx, vy)
        if (speed > AIR.minSpeed) {
          const count = isLite ? LITE.puffsPerMove : Math.min(3, 1 + Math.floor(speed / 500))
          for (let i = 0; i < count; i += 1) spawnPuff(x, y, vx / speed, vy / speed, speed, false)
          if (!isLite && Math.random() < STARDUST_CHANCE) spawnSpark(x, y, rand(-24, 24), rand(-24, 24), rand(1.6, 3), rand(0.5, 0.9))
        }
      } else {
        const last = points[points.length - 1]
        const step = last ? Math.hypot(x - last.x, y - last.y) : 0
        if (!last || step >= PENCIL.minStep) {
          travelled += step
          points.push({ x, y, age: 0, distance: travelled })
        }
      }
      ensureRunning()
    },
    /** A press at `x`, `y`: sparks fly out from it, and the jetpack kicks. */
    burst(x, y) {
      const { speedMin, speedMax, size, life } = SPARK[mode]
      const count = Math.round(SPARK[mode].count * (isLite ? LITE.sparkShare : 1))
      const turn = Math.random() * Math.PI
      for (let i = 0; i < count; i += 1) {
        const angle = turn + (Math.PI * 2 * i) / count
        const speed = rand(speedMin, speedMax)
        spawnSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, size * rand(0.7, 1.2), life)
      }
      if (mode === 'air' && emitter) {
        for (let i = 0; i < 6; i += 1) {
          const angle = (Math.PI * 2 * i) / 6
          spawnPuff(emitter.x, emitter.y, Math.cos(angle), Math.sin(angle), 260, false)
        }
      }
      ensureRunning()
    },
    setVisible(next) {
      visible = next
      if (next) ensureRunning()
    },
    destroy() {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    },
  }
}
