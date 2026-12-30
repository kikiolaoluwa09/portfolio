import { FINALE, land, mix, smooth, smoother, span } from './timeline'

// The phone's own size; PhoneRig's `w-57.5 h-117.5` is the same in px.
const PHONE = { width: 230, height: 470 }
// Room the tilted phone, its floating layers and the ring of icons need.
const FOOTPRINT = { width: 620, height: 700 }
const MAX_SCALE = 1.12
// Share of the screen's height the phone fills once it faces you.
const FACING_HEIGHT = 0.66

const REST_GAP = 11
const FLOAT_GAP = 72
const TILT = { x: 58, z: -40 }
const RING = { x: 285, y: 84, levels: 150 }
const RING_SPEED = 0.42
const TILE_IN_S = 0.5

/**
 * Moves the phone, its layers and the circling icons. It writes transforms straight to the elements,
 * so a frame costs no React work and no layout.
 *
 * @param {{ scene: HTMLElement, rig: HTMLElement, layers: HTMLElement[], posts: HTMLElement[],
 *   screen: HTMLElement, tiles: HTMLElement[] }} elements
 * @param {{ from: number, until: number }[]} steps when each layer loads, same order as `layers`
 * @param {number[]} tileSteps index into `steps` for each tile
 */
export function createPhoneMotion({ scene, rig, layers, posts, screen, tiles }, steps, tileSteps) {
  let scale = 1
  let facing = 1
  let toCenter = { x: 0, y: 0 }
  let isSmall = false

  function resize() {
    const box = scene.getBoundingClientRect()
    scale = Math.min(MAX_SCALE, box.width / FOOTPRINT.width, box.height / FOOTPRINT.height)
    facing = Math.min(1.3, (window.innerHeight * FACING_HEIGHT) / PHONE.height)
    toCenter = {
      x: window.innerWidth / 2 - box.left - box.width / 2,
      y: window.innerHeight / 2 - box.top - box.height / 2,
    }
    isSmall = box.width < FOOTPRINT.width * 0.8
  }

  function drawLayers(build, time) {
    let top = 0
    layers.forEach((layer, i) => {
      const loaded = span(build, steps[i].from, steps[i].until)
      const floating = 40 + i * FLOAT_GAP + Math.sin(time * 1.1 + i) * 5
      const z = 12 + mix(floating, i * REST_GAP, land(span(loaded, 0.45, 1)))
      top = Math.max(top, z)
      layer.style.transform = `translateZ(${z.toFixed(2)}px)`
      const solid = smooth(span(loaded, 0, 0.4))
      layer.firstElementChild.style.opacity = 1 - solid
      layer.lastElementChild.style.opacity = solid
    })
    posts.forEach((post, i) => {
      const x = i % 2 ? PHONE.width - 16 : 16
      const y = i > 1 ? PHONE.height - 16 : 16
      post.style.transform = `translate3d(${x}px, ${y}px, 0) rotateY(-90deg) scaleX(${(top / 100).toFixed(3)})`
      post.style.opacity = 0.7 * (1 - span(build, 0.93, 1))
    })
  }

  function drawTiles(build, time, clock) {
    tiles.forEach((tile, i) => {
      const step = steps[tileSteps[i]]
      // One after another within their layer's turn, so they stream in.
      const start = mix(step.from, step.until, ((i * 5) % tiles.length) / tiles.length / 3)
      const docked = smoother(span(build, start, mix(step.from, step.until, 0.72)))
      const angle = (i / tiles.length) * Math.PI * 2 + time * RING_SPEED + docked * 2.4
      const depth = Math.sin(angle)
      const reach = 1 - docked
      const x = Math.cos(angle) * RING.x * reach * scale * (isSmall ? 0.92 : 1)
      const level = ((i % 3) - 1) * RING.levels
      const y = (depth * RING.y + level + Math.sin(time * 1.3 + i * 2) * 6) * reach * scale + 24 * docked * scale
      const arrived = smoother(span(clock, i * 0.03, i * 0.03 + TILE_IN_S))
      const size = mix(0.72, 1.06, (depth + 1) / 2) * mix(1, 0.35, docked) * arrived * Math.max(0.62, scale)
      tile.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${size.toFixed(3)})`
      tile.style.opacity = mix(0.55, 1, (depth + 1) / 2) * (1 - span(docked, 0.75, 1))
      // Behind the phone on the far side of the ring.
      const order = depth > 0 || docked > 0.4 ? '3' : '1'
      if (tile.style.zIndex !== order) tile.style.zIndex = order
    })
  }

  /**
   * @param {number} build loading shown so far, 0..1
   * @param {number} finale seconds since loading finished, or -1
   * @param {number} time seconds, for drifting
   */
  function draw(build, finale, time) {
    if (finale < 0) {
      drawLayers(build, time)
      drawTiles(build, time, time)
    } else {
      // The last step ends exactly here, so everything is put at rest.
      drawLayers(1, time)
      drawTiles(1, time, time)
    }

    const turn = smoother(span(finale, ...FINALE.turn))
    const gone = smooth(span(finale, ...FINALE.dissolve))
    screen.style.opacity = smooth(span(finale, ...FINALE.light))
    const sway = Math.sin(time * 0.45) * 3 * (1 - turn)
    const size = mix(scale * 0.9, facing, turn) * (1 + gone * 0.12)
    rig.style.transform = `translate3d(${(toCenter.x * turn).toFixed(1)}px, ${mix(74 * scale, toCenter.y, turn).toFixed(1)}px, 0) scale(${size.toFixed(4)}) rotateX(${mix(TILT.x, 0, turn).toFixed(2)}deg) rotateZ(${mix(TILT.z + sway, 0, turn).toFixed(2)}deg)`
    scene.style.opacity = 1 - gone
    // Its many layers would otherwise still be composited while the particles fly.
    if (gone >= 1) scene.style.visibility = 'hidden'
  }

  resize()
  return {
    draw,
    resize,
    /** Its size on screen once it faces you, for the particles that leave it. */
    get size() {
      return { width: PHONE.width * facing, height: PHONE.height * facing }
    },
  }
}
