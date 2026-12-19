import {
  BufferGeometry,
  CapsuleGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TorusGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Built from primitives, so there is no model file to download. Units are arbitrary: the figure
// is about 3.9 tall, faces +z, and "left" means the viewer's left (-x).
const UPPER_ARM = 0.5
const FOREARM = 0.46
const THIGH = 0.56
const STAR_POINTS = 8

const createMaterials = () => ({
  suit: new MeshStandardMaterial({ color: '#f4f7fb', roughness: 0.62 }),
  joint: new MeshStandardMaterial({ color: '#9aa8ba', roughness: 0.7 }),
  glove: new MeshStandardMaterial({ color: '#52627a', roughness: 0.6 }),
  metal: new MeshStandardMaterial({ color: '#c3ccd8', roughness: 0.3, metalness: 0.7 }),
  band: new MeshStandardMaterial({ color: '#d0303a', roughness: 0.55 }),
  blue: new MeshStandardMaterial({ color: '#2563eb', roughness: 0.4 }),
  visor: new MeshPhysicalMaterial({ color: '#0b1a33', roughness: 0.12, metalness: 0.55, clearcoat: 1 }),
  glow: new MeshBasicMaterial({ color: '#e0f2fe' }),
  lamp: new MeshBasicMaterial({ color: '#ff5f4d' }),
  flame: new MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85, depthWrite: false }),
  flameCore: new MeshBasicMaterial({ color: '#f0f9ff', transparent: true, opacity: 0.95, depthWrite: false }),
})

/** Adds a mesh to `parent` at `position`, optionally squashed, and returns it. */
function part(parent, geometry, material, [x, y, z] = [0, 0, 0], scale) {
  const mesh = new Mesh(geometry, material)
  mesh.position.set(x, y, z)
  if (scale) mesh.scale.set(...scale)
  parent.add(mesh)
  return mesh
}

function joint(parent, x, y, z) {
  const group = new Group()
  group.position.set(x, y, z)
  parent.add(group)
  return group
}

/** The four-pointed glint on the visor. */
function starGeometry() {
  const shape = new Shape()
  for (let i = 0; i < STAR_POINTS; i += 1) {
    const radius = i % 2 ? 0.045 : 0.2
    const angle = (i / STAR_POINTS) * Math.PI * 2
    const point = [Math.cos(angle) * radius, Math.sin(angle) * radius]
    if (i === 0) shape.moveTo(...point)
    else shape.lineTo(...point)
  }
  return new ShapeGeometry(shape)
}

function buildHead(body, materials) {
  const head = joint(body, 0, 0.6, 0)
  const helmet = new Group()
  helmet.position.y = 0.52
  head.add(helmet)

  part(helmet, new SphereGeometry(0.64, 40, 28), materials.suit)
  part(helmet, new SphereGeometry(0.54, 40, 28), materials.visor, [0, -0.01, 0.2], [1, 0.86, 0.93])
  part(helmet, new TorusGeometry(0.52, 0.055, 12, 48), materials.metal, [0, -0.01, 0.3], [1, 0.87, 1])
  for (const side of [-1, 1]) {
    const cap = part(helmet, new CylinderGeometry(0.17, 0.17, 0.12, 24), materials.band, [side * 0.62, 0, 0])
    cap.rotation.z = Math.PI / 2
  }
  part(helmet, new CylinderGeometry(0.018, 0.018, 0.3, 8), materials.metal, [0.56, 0.36, -0.05])
  part(helmet, new SphereGeometry(0.05, 12, 10), materials.lamp, [0.56, 0.53, -0.05])

  const star = part(helmet, starGeometry(), materials.glow, [0.17, 0.13, 0.71])

  const smile = new Group()
  smile.position.set(0, -0.02, 0.715)
  helmet.add(smile)
  const eye = new TorusGeometry(0.075, 0.02, 8, 18, Math.PI)
  part(smile, eye, materials.glow, [-0.17, 0.06, -0.03])
  part(smile, eye, materials.glow, [0.17, 0.06, -0.03])
  const mouth = part(smile, new TorusGeometry(0.1, 0.02, 8, 22, Math.PI), materials.glow, [0, -0.08, 0])
  mouth.rotation.z = Math.PI

  return { head, star, smile }
}

function buildTorso(body, materials) {
  part(body, new RoundedBoxGeometry(1.08, 1.16, 0.74, 5, 0.3), materials.suit)
  const collar = part(body, new TorusGeometry(0.36, 0.085, 12, 36), materials.metal, [0, 0.58, 0])
  collar.rotation.x = Math.PI / 2
  const belt = part(body, new TorusGeometry(0.45, 0.06, 10, 36), materials.band, [0, -0.46, 0], [1, 0.72, 1])
  belt.rotation.x = Math.PI / 2
  part(body, new RoundedBoxGeometry(0.9, 0.42, 0.66, 4, 0.2), materials.suit, [0, -0.6, 0])

  // Chest pack: dial, warning lamp and a row of switches.
  part(body, new RoundedBoxGeometry(0.66, 0.44, 0.2, 4, 0.07), materials.metal, [0, 0.06, 0.4])
  const dial = part(body, new CylinderGeometry(0.1, 0.1, 0.05, 24), materials.blue, [0.18, 0.1, 0.51])
  dial.rotation.x = Math.PI / 2
  const lamp = part(body, new CircleGeometry(0.045, 16), materials.lamp, [0.18, -0.08, 0.506])
  for (let i = 0; i < 3; i += 1) {
    part(body, new RoundedBoxGeometry(0.24, 0.045, 0.04, 2, 0.015), materials.glove, [-0.14, 0.17 - i * 0.1, 0.505])
  }

  // Life-support pack, rising behind the helmet.
  part(body, new RoundedBoxGeometry(1.12, 1.5, 0.5, 4, 0.16), materials.joint, [0, 0.22, -0.56])
  part(body, new RoundedBoxGeometry(1.16, 0.14, 0.54, 3, 0.05), materials.band, [0, 0.6, -0.56])

  const flames = [-1, 1].map((side) => {
    // Far enough apart for the flames to show either side of the legs.
    part(body, new CylinderGeometry(0.12, 0.19, 0.24, 20), materials.metal, [side * 0.5, -0.6, -0.56])
    const flame = joint(body, side * 0.5, -0.72, -0.56)
    const outer = part(flame, new ConeGeometry(0.17, 0.75, 18), materials.flame, [0, -0.375, 0])
    const core = part(flame, new ConeGeometry(0.085, 0.42, 14), materials.flameCore, [0, -0.21, 0])
    outer.rotation.x = Math.PI
    core.rotation.x = Math.PI
    return flame
  })
  return { flames, lamp }
}

function buildArm(body, side, materials) {
  const shoulder = joint(body, side * 0.6, 0.36, 0)
  part(shoulder, new SphereGeometry(0.25, 24, 18), materials.suit)
  part(shoulder, new CapsuleGeometry(0.19, 0.34, 8, 20), materials.suit, [0, -0.26, 0])
  const badge = part(shoulder, new TorusGeometry(0.2, 0.035, 10, 28), materials.band, [0, -0.3, 0])
  badge.rotation.x = Math.PI / 2

  const elbow = joint(shoulder, 0, -UPPER_ARM, 0)
  part(elbow, new SphereGeometry(0.185, 20, 16), materials.joint)
  part(elbow, new CapsuleGeometry(0.175, 0.24, 8, 20), materials.suit, [0, -0.2, 0])
  const cuff = part(elbow, new TorusGeometry(0.16, 0.05, 10, 28), materials.metal, [0, -0.36, 0])
  cuff.rotation.x = Math.PI / 2

  const hand = joint(elbow, 0, -FOREARM, 0)
  part(hand, new SphereGeometry(0.19, 22, 18), materials.glove, [0, -0.06, 0], [1, 1, 0.9])
  // Index finger and thumb grow out of the fist, so one hand can rest, point or thumbs-up.
  const index = joint(hand, 0, -0.18, 0.02)
  part(index, new CapsuleGeometry(0.066, 0.24, 6, 14), materials.glove, [0, -0.12, 0])
  const tip = joint(index, 0, -0.306, 0)
  const thumb = joint(hand, 0, -0.06, 0.12)
  const thumbMesh = part(thumb, new CapsuleGeometry(0.068, 0.17, 6, 14), materials.glove, [0, 0, 0.12])
  thumbMesh.rotation.x = Math.PI / 2
  return { shoulder, elbow, index, thumb, tip }
}

function buildLeg(body, side, materials) {
  const hip = joint(body, side * 0.25, -0.68, 0)
  part(hip, new CapsuleGeometry(0.225, 0.36, 8, 20), materials.suit, [0, -0.24, 0])
  const knee = joint(hip, 0, -THIGH, 0)
  part(knee, new SphereGeometry(0.215, 20, 16), materials.joint)
  part(knee, new CapsuleGeometry(0.205, 0.24, 8, 20), materials.suit, [0, -0.24, 0])
  const stripe = part(knee, new TorusGeometry(0.205, 0.04, 10, 28), materials.band, [0, -0.24, 0])
  stripe.rotation.x = Math.PI / 2
  part(knee, new RoundedBoxGeometry(0.4, 0.28, 0.58, 4, 0.12), materials.glove, [0, -0.55, 0.08])
  part(knee, new RoundedBoxGeometry(0.43, 0.09, 0.62, 3, 0.04), materials.metal, [0, -0.69, 0.08])
  return { hip, knee }
}

/**
 * The spacewalking astronaut as a tree of joints. `root` places it, `spinner` turns it during
 * tricks and `body` leans; `stage.js` drives every joint.
 */
export function createAstronautModel() {
  const materials = createMaterials()
  const root = new Group()
  const spinner = joint(root, 0, 0, 0)
  const body = joint(spinner, 0, 0, 0)

  const rig = {
    root,
    spinner,
    body,
    ...buildTorso(body, materials),
    ...buildHead(body, materials),
    left: { ...buildArm(body, -1, materials), ...buildLeg(body, -1, materials) },
    right: { ...buildArm(body, 1, materials), ...buildLeg(body, 1, materials) },
  }

  const dispose = () => {
    root.traverse(({ geometry }) => {
      if (geometry instanceof BufferGeometry) geometry.dispose()
    })
    for (const material of Object.values(materials)) {
      if (material instanceof Material) material.dispose()
    }
  }
  return { rig, dispose }
}
