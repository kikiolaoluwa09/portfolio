import { CapsuleGeometry, Group, Mesh, SphereGeometry, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Building blocks shared by every character. Units are arbitrary: a figure is about 3.9 tall, faces
// +z, and "left" means the viewer's left (-x).
const UPPER_ARM = 0.5
const FOREARM = 0.46
const THIGH = 0.56

/** Adds a mesh to `parent` at `position`, optionally squashed, and returns it. */
export function part(parent, geometry, material, [x, y, z] = [0, 0, 0], scale) {
  const mesh = new Mesh(geometry, material)
  mesh.position.set(x, y, z)
  if (scale) mesh.scale.set(...scale)
  parent.add(mesh)
  return mesh
}

export function joint(parent, x, y, z) {
  const group = new Group()
  group.position.set(x, y, z)
  parent.add(group)
  return group
}

/** @param {{ sleeve: object, trim: object, elbow: object, cuff: object, hand: object }} materials */
export function buildArm(body, side, materials) {
  const shoulder = joint(body, side * 0.6, 0.36, 0)
  part(shoulder, new SphereGeometry(0.25, 24, 18), materials.sleeve)
  part(shoulder, new CapsuleGeometry(0.19, 0.34, 8, 20), materials.sleeve, [0, -0.26, 0])
  const badge = part(shoulder, new TorusGeometry(0.2, 0.035, 10, 28), materials.trim, [0, -0.3, 0])
  badge.rotation.x = Math.PI / 2

  const elbow = joint(shoulder, 0, -UPPER_ARM, 0)
  part(elbow, new SphereGeometry(0.185, 20, 16), materials.elbow)
  part(elbow, new CapsuleGeometry(0.175, 0.24, 8, 20), materials.sleeve, [0, -0.2, 0])
  const cuff = part(elbow, new TorusGeometry(0.16, 0.05, 10, 28), materials.cuff, [0, -0.36, 0])
  cuff.rotation.x = Math.PI / 2

  const hand = joint(elbow, 0, -FOREARM, 0)
  part(hand, new SphereGeometry(0.19, 22, 18), materials.hand, [0, -0.06, 0], [1, 1, 0.9])
  // Index finger and thumb grow out of the fist, so one hand can rest, point or thumbs-up.
  const index = joint(hand, 0, -0.18, 0.02)
  part(index, new CapsuleGeometry(0.066, 0.24, 6, 14), materials.hand, [0, -0.12, 0])
  const tip = joint(index, 0, -0.306, 0)
  const thumb = joint(hand, 0, -0.06, 0.12)
  const thumbMesh = part(thumb, new CapsuleGeometry(0.068, 0.17, 6, 14), materials.hand, [0, 0, 0.12])
  thumbMesh.rotation.x = Math.PI / 2
  return { shoulder, elbow, index, thumb, tip }
}

/** @param {{ leg: object, knee: object, trim: object, boot: object, sole: object }} materials */
export function buildLeg(body, side, materials) {
  const hip = joint(body, side * 0.25, -0.68, 0)
  part(hip, new CapsuleGeometry(0.225, 0.36, 8, 20), materials.leg, [0, -0.24, 0])
  const knee = joint(hip, 0, -THIGH, 0)
  part(knee, new SphereGeometry(0.215, 20, 16), materials.knee)
  part(knee, new CapsuleGeometry(0.205, 0.24, 8, 20), materials.leg, [0, -0.24, 0])
  const stripe = part(knee, new TorusGeometry(0.205, 0.04, 10, 28), materials.trim, [0, -0.24, 0])
  stripe.rotation.x = Math.PI / 2
  part(knee, new RoundedBoxGeometry(0.4, 0.28, 0.58, 4, 0.12), materials.boot, [0, -0.55, 0.08])
  part(knee, new RoundedBoxGeometry(0.43, 0.09, 0.62, 3, 0.04), materials.sole, [0, -0.69, 0.08])
  return { hip, knee }
}

/** Smiling eyes and mouth, drawn as three thin arcs. Returns the group, to show by scaling. */
export function buildSmile(head, material, [x, y, z]) {
  const smile = joint(head, x, y, z)
  const eye = new TorusGeometry(0.075, 0.02, 8, 18, Math.PI)
  part(smile, eye, material, [-0.17, 0.06, -0.03])
  part(smile, eye, material, [0.17, 0.06, -0.03])
  const mouth = part(smile, new TorusGeometry(0.1, 0.02, 8, 22, Math.PI), material, [0, -0.08, 0])
  mouth.rotation.z = Math.PI
  return smile
}

/** Never quite 0: a zero scale has no inverse for the lighting maths. */
export const visibleScale = (value) => Math.max(0.01, value)
