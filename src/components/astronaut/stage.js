import {
  ACESFilmicToneMapping,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createCharacterModel } from './model'
import { visibleScale } from './parts'
import { FLOAT_POSE, TRICKS } from './poses'

// Loaded on demand (see `useAstronautStage`), so three.js never delays the page.

const FIELD_OF_VIEW = 22
const MAX_PIXEL_RATIO = 2
// Time past this is dropped, so returning to the tab doesn't fast-forward.
const MAX_FRAME_S = 0.1
const MAX_STEP_S = 1 / 40
// Joints are springs with a little overshoot, so limbs land with weight.
const STIFFNESS = 110
const DAMPING = 14
const LOOK_HEAD = { x: 0.45, y: 0.75 }
const LOOK_BODY = 0.4
// Flying: it leans into the direction, its legs stream out behind and the thrusters open up.
const FLIGHT = { pitch: 0.4, roll: 0.12, legs: 0.6, knees: 0.35, arm: 0.35, thrust: 0.9 }
const IDLE_SWAY = { lift: 0.05, limb: 0.09, body: 0.05 }

/**
 * Renders a character into its own small transparent canvas inside `host`.
 *
 * @param {HTMLElement} host
 * @param {{ character?: 'astronaut' | 'pilot', width: number, height: number, viewHeight: number, pin?: [number, number], fps?: number, maxPixelRatio?: number,
 *   isStill: boolean, pose?: object, onLost: () => void }} options
 *   `viewHeight` is how many model units fit vertically. `pin` keeps the left fingertip on that
 *   canvas pixel whatever the pose. `isStill` (reduced motion) draws single frames, with no
 *   idle movement or tricks.
 */
export function createAstronautStage(host, options) {
  const { width, height, viewHeight, pin, fps, maxPixelRatio = MAX_PIXEL_RATIO, isStill, onLost } = options
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio))
  renderer.setSize(width, height)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1
  const canvas = renderer.domElement
  host.append(canvas)

  const scene = new Scene()
  const environment = new RoomEnvironment()
  const generator = new PMREMGenerator(renderer)
  const reflections = generator.fromScene(environment, 0.04)
  scene.environment = reflections.texture
  scene.environmentIntensity = 0.45
  environment.dispose()
  generator.dispose()

  const key = new DirectionalLight('#ffffff', 2.6)
  key.position.set(-3, 5, 6)
  const rim = new DirectionalLight('#7cc4ff', 2.2)
  rim.position.set(4, 2, -4)
  scene.add(key, rim, new HemisphereLight('#ffffff', '#6fbce6', 1))

  const distance = viewHeight / 2 / Math.tan((FIELD_OF_VIEW * Math.PI) / 360)
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, width / height, 0.1, distance * 3)
  camera.position.z = distance

  const { rig, dispose } = createCharacterModel(options.character ?? 'astronaut')
  scene.add(rig.root)
  const unitsPerPx = viewHeight / height
  const pinPoint = pin && new Vector3((pin[0] - width / 2) * unitsPerPx, (height / 2 - pin[1]) * unitsPerPx, 0)
  const tipPoint = new Vector3()

  let basePose = options.pose ?? FLOAT_POSE
  const value = { ...basePose }
  const speed = Object.fromEntries(Object.keys(value).map((name) => [name, 0]))
  const look = { x: 0, y: 0 }
  const flight = { x: 0, y: 0 }
  let trick = null // { at, seconds, time }
  let elapsed = 0
  let frame = 0
  let lastTime = 0
  let isRunning = false
  let isDestroyed = false

  /** Where each joint wants to be now: pose, then trick, then gaze and idle drift on top. */
  function targetPose() {
    const target = { ...basePose, ...trick?.at(trick.time / trick.seconds, trick.time) }
    target.headY += look.x * LOOK_HEAD.x
    target.headX -= look.y * LOOK_HEAD.y
    target.bodyY += look.x * LOOK_BODY
    const pace = Math.min(1, Math.hypot(flight.x, flight.y))
    target.bodyX -= flight.y * FLIGHT.pitch
    target.bodyZ -= flight.x * FLIGHT.roll
    target.hipLX += pace * FLIGHT.legs
    target.hipRX += pace * FLIGHT.legs * 0.6
    target.kneeLX += pace * FLIGHT.knees
    target.armRZ += pace * FLIGHT.arm
    target.thrust += pace * FLIGHT.thrust
    if (isStill) return target

    const drift = Math.sin(elapsed * 1.6)
    const kick = Math.sin(elapsed * 2.3)
    target.lift += drift * IDLE_SWAY.lift
    target.bodyX += Math.sin(elapsed * 0.9) * IDLE_SWAY.body
    target.hipLX += kick * IDLE_SWAY.limb * 2
    target.hipRX -= kick * IDLE_SWAY.limb * 2
    target.kneeLX += (1 - kick) * IDLE_SWAY.limb
    target.kneeRX += (1 + kick) * IDLE_SWAY.limb
    target.armRX += drift * IDLE_SWAY.limb
    if (!pin) target.armLX -= drift * IDLE_SWAY.limb
    return target
  }

  function moveJoints(dt) {
    const target = targetPose()
    for (const name of Object.keys(value)) {
      if (isStill) {
        value[name] = target[name]
        continue
      }
      speed[name] += (STIFFNESS * (target[name] - value[name]) - DAMPING * speed[name]) * dt
      value[name] += speed[name] * dt
    }
    rig.spinner.rotation.set(target.spinX ?? 0, target.spinY ?? 0, target.spinZ ?? 0)
  }

  function applyJoints() {
    const { body, head, left, right, animate } = rig
    body.position.y = value.lift
    body.rotation.set(value.bodyX, value.bodyY, value.bodyZ)
    head.rotation.set(value.headX, value.headY, value.headZ)
    for (const [side, limb] of [['L', left], ['R', right]]) {
      limb.shoulder.rotation.set(value[`arm${side}X`], 0, value[`arm${side}Z`])
      limb.elbow.rotation.set(value[`elbow${side}X`], 0, value[`elbow${side}Z`])
      limb.hip.rotation.x = value[`hip${side}X`]
      limb.knee.rotation.x = value[`knee${side}X`]
      limb.index.scale.setScalar(visibleScale(value[`point${side}`]))
      limb.thumb.scale.setScalar(visibleScale(value[`thumb${side}`]))
    }
    animate(value, elapsed, isStill)
  }

  /** Moves the whole figure so its left fingertip lands exactly on the pinned pixel. */
  function holdFingertip() {
    rig.root.position.set(0, 0, 0)
    rig.root.updateMatrixWorld(true)
    rig.left.tip.getWorldPosition(tipPoint)
    rig.root.position.copy(pinPoint).sub(tipPoint)
  }

  function draw(dt) {
    elapsed += dt
    if (trick) {
      trick.time += dt
      if (trick.time >= trick.seconds) trick = null
    }
    // A slow frame is split into steps short enough for the springs to stay stable.
    const steps = Math.max(1, Math.ceil(dt / MAX_STEP_S))
    for (let step = 0; step < steps; step += 1) moveJoints(dt / steps)
    applyJoints()
    if (pin) holdFingertip()
    renderer.render(scene, camera)
  }

  function tick(time) {
    frame = requestAnimationFrame(tick)
    const since = (time - lastTime) / 1000
    // A little slack, so a 60 Hz screen asked for 30 fps draws every second frame, not every third.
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
    setPose(pose) {
      basePose = pose
      if (isStill) draw(0)
    },
    /** Turns the head, and a little of the body, toward x / y in -1 to 1 (y up). */
    look(x, y) {
      look.x = x
      look.y = y
      if (isStill) draw(0)
    },
    /** Which way it is flying, -1 to 1 each way (y up). */
    fly(x, y) {
      flight.x = x
      flight.y = y
    },
    play(name) {
      if (!isStill) trick = { ...TRICKS[name], time: 0 }
    },
    /** A gust along the screen's vertical axis, -1 to 1: rocks the body and trails the limbs. */
    push(force) {
      if (isStill) return
      speed.bodyX += force * 1.2
      speed.lift += force * 0.6
      speed.armLZ -= force * 2
      speed.armRZ += force * 2
      speed.kneeLX += Math.abs(force) * 2
      speed.thrust += Math.abs(force) * 4
    },
    isPerforming: () => trick !== null,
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
      dispose()
      reflections.dispose()
      renderer.dispose()
      // Browsers allow only a few live contexts; don't wait for garbage collection.
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
