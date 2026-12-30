import {
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'

// Light mode's 3D cursor: a folded paper dart. Loaded on demand, like the astronaut.

const FIELD_OF_VIEW = 24
const MAX_PIXEL_RATIO = 2
const MAX_FRAME_S = 1 / 20
const EDGE_RADIUS = 0.013
const UP = new Vector3(0, 1, 0)

// The nose is the origin, so the click point stays put however the plane turns. It flies along +y
// and its wings face the viewer.
const NOSE = [0, 0, 0]
const CREASE = { left: [-0.045, -0.96, 0], right: [0.045, -0.96, 0] }
const WING_TIP = { left: [-0.5, -1.0, 0.1], right: [0.5, -1.0, 0.1] }
const KEEL = [0, -0.9, -0.34]

// Rest: nose up and to the left like an arrow cursor, rolled so one side of the fold shows.
const REST = { heading: 0.76, roll: -0.5, pitch: 0.42 }
const SPRING = { stiffness: 150, damping: 13 }
const ROLL_S = 0.6
const HOLD_FLAP = 3.2

const smooth = (t) => t * t * (3 - 2 * t)

function triangle(a, b, c) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute([...a, ...b, ...c], 3))
  geometry.computeVertexNormals()
  return geometry
}

/** A pencil line between two points. */
function edge(from, to, material) {
  const start = new Vector3(...from)
  const along = new Vector3(...to).sub(start)
  const mesh = new Mesh(new CylinderGeometry(EDGE_RADIUS, EDGE_RADIUS, along.length(), 6), material)
  mesh.position.copy(start).addScaledVector(along, 0.5)
  mesh.quaternion.copy(new Quaternion().setFromUnitVectors(UP, along.normalize()))
  return mesh
}

function buildPlane() {
  const paper = new MeshStandardMaterial({
    color: '#ffffff',
    // Paper lets light through, so its shaded side never goes grey.
    emissive: '#dfeaf8',
    emissiveIntensity: 0.45,
    roughness: 0.8,
    side: DoubleSide,
  })
  const keel = new MeshStandardMaterial({ color: '#bcd3ee', roughness: 0.8, side: DoubleSide })
  const pencil = new MeshStandardMaterial({ color: '#1b2433', roughness: 0.7 })
  const plane = new Group()

  const wings = ['left', 'right'].map((side) => {
    const wing = new Group()
    wing.add(
      new Mesh(triangle(NOSE, WING_TIP[side], CREASE[side]), paper),
      edge(NOSE, WING_TIP[side], pencil),
      edge(WING_TIP[side], CREASE[side], pencil),
      edge(NOSE, CREASE[side], pencil),
    )
    plane.add(wing, new Mesh(triangle(NOSE, CREASE[side], KEEL), keel), edge(CREASE[side], KEEL, pencil))
    return wing
  })
  plane.add(edge(NOSE, KEEL, pencil))
  return { plane, wings, keel, materials: [paper, keel, pencil] }
}

/**
 * @param {HTMLElement} host
 * @param {{ width: number, height: number, viewHeight: number, pin: [number, number],
 *   fps?: number, maxPixelRatio?: number, isStill: boolean, onLost: () => void }} options `pin` is the canvas pixel the nose sits on
 */
export function createPlaneStage(host, { width, height, viewHeight, pin, fps, maxPixelRatio = MAX_PIXEL_RATIO, isStill, onLost }) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio))
  renderer.setSize(width, height)
  const canvas = renderer.domElement
  host.append(canvas)

  const scene = new Scene()
  const sun = new DirectionalLight('#ffffff', 2.4)
  sun.position.set(-3, 4, 5)
  scene.add(sun, new HemisphereLight('#ffffff', '#a9c4e6', 1.7))
  const distance = viewHeight / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360)
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, width / height, 0.1, distance * 3)
  camera.position.z = distance

  const { plane, wings, keel, materials } = buildPlane()
  const unitsPerPx = viewHeight / height
  const heading = new Group()
  heading.position.set((pin[0] - width / 2) * unitsPerPx, (height / 2 - pin[1]) * unitsPerPx, 0)
  heading.rotation.z = REST.heading
  heading.add(plane)
  scene.add(heading)

  const restColor = new Color('#bcd3ee')
  const activeColor = new Color('#0a66c2')
  // Springs, so it banks into turns and swings back out of them.
  const value = { bank: 0, climb: 0, flap: 0, tint: 0 }
  const speed = { bank: 0, climb: 0, flap: 0, tint: 0 }
  const target = { bank: 0, climb: 0, flap: 0, tint: 0 }
  let rollTime = -1
  let elapsed = 0
  let frame = 0
  let lastTime = 0
  let isRunning = false
  let isDestroyed = false

  function draw(dt) {
    elapsed += dt
    for (const name of Object.keys(value)) {
      if (isStill) value[name] = target[name]
      else {
        speed[name] += (SPRING.stiffness * (target[name] - value[name]) - SPRING.damping * speed[name]) * dt
        value[name] += speed[name] * dt
      }
    }
    if (rollTime >= 0) {
      rollTime += dt
      if (rollTime >= ROLL_S) rollTime = -1
    }
    const spin = rollTime >= 0 ? smooth(rollTime / ROLL_S) * Math.PI * 2 : 0
    const drift = isStill ? 0 : Math.sin(elapsed * 1.7) * 0.07
    // Its own axis is y, so a turn about it is a roll.
    plane.rotation.set(REST.pitch + value.climb * 0.3, REST.roll + value.bank * 0.45 + drift + spin, 0, 'XYZ')
    const flutter = isStill ? 0 : Math.sin(elapsed * 15) * 0.16 * Math.min(1, value.flap)
    wings[0].rotation.y = value.flap * 0.18 + flutter
    wings[1].rotation.y = -wings[0].rotation.y
    keel.color.lerpColors(restColor, activeColor, Math.min(1, Math.max(0, value.tint)))
    renderer.render(scene, camera)
  }

  function tick(time) {
    frame = requestAnimationFrame(tick)
    const since = (time - lastTime) / 1000
    if (fps && since < 0.9 / fps) return
    lastTime = time
    draw(Math.min(since, MAX_FRAME_S))
  }

  function handleLost(event) {
    event.preventDefault()
    if (!isDestroyed) onLost()
  }
  canvas.addEventListener('webglcontextlost', handleLost)
  draw(0)

  return {
    /** Which way it is flying, -1 to 1 each way (y up). */
    fly(x, y) {
      target.bank = x
      target.climb = y
      if (isStill) draw(0)
    },
    /** Over something clickable its keel turns blue and its wings flutter; holding on, they fold in. */
    setActive(isActive, isHolding = false) {
      target.flap = isHolding ? HOLD_FLAP : isActive ? 1 : 0
      target.tint = isActive ? 1 : 0
      if (isStill) draw(0)
    },
    /** One barrel roll. */
    roll() {
      if (!isStill && rollTime < 0) rollTime = 0
    },
    setRunning(next) {
      if (isStill || next === isRunning) return
      isRunning = next
      cancelAnimationFrame(frame)
      if (!next) return
      lastTime = performance.now()
      frame = requestAnimationFrame(tick)
    },
    destroy() {
      isDestroyed = true
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', handleLost)
      scene.traverse(({ geometry }) => geometry?.dispose())
      for (const material of materials) material.dispose()
      renderer.dispose()
      // Browsers allow only a few live contexts; don't wait for garbage collection.
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
