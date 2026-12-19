import {
  BoxGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  DoubleSide,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TorusGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { buildSmile, joint, part, visibleScale } from './parts'

const HEAD_RADIUS = 0.58
const CAP_RADIUS = 0.63
// The cap and the goggle strap sit tipped back, leaving the face clear.
const CAP_TILT = -0.35
const STRAP_TILT = 0.49
const SCARF_SEGMENTS = 4
const SCARF_SEGMENT_LENGTH = 0.3
const BLINK_EVERY_S = 3.4
const BLINK_S = 0.13

// Light mode's colours: paper, graphite and the blues, as in index.css.
const createMaterials = () => ({
  paper: new MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, side: DoubleSide }),
  shade: new MeshStandardMaterial({ color: '#bcd3ee', roughness: 0.85, side: DoubleSide }),
  jacket: new MeshStandardMaterial({ color: '#d0e1f5', roughness: 0.8 }),
  graphite: new MeshStandardMaterial({ color: '#4a5568', roughness: 0.75 }),
  ink: new MeshStandardMaterial({ color: '#1b2433', roughness: 0.6 }),
  accent: new MeshStandardMaterial({ color: '#0a66c2', roughness: 0.65, side: DoubleSide }),
  metal: new MeshStandardMaterial({ color: '#c9d8ea', roughness: 0.3, metalness: 0.6 }),
  lens: new MeshPhysicalMaterial({ color: '#4ba3ef', roughness: 0.1, metalness: 0.2, clearcoat: 1 }),
  cheek: new MeshStandardMaterial({ color: '#f5b9ae', roughness: 1 }),
  pencil: new MeshBasicMaterial({ color: '#1b2433' }),
})

function triangle(points) {
  const shape = new Shape()
  shape.moveTo(...points[0])
  shape.lineTo(...points[1])
  shape.lineTo(...points[2])
  return new ShapeGeometry(shape)
}

function buildPilotHead(parent, materials) {
  const head = joint(parent, 0, 0.5, 0)
  part(head, new SphereGeometry(HEAD_RADIUS, 40, 28), materials.paper)
  part(head, new SphereGeometry(0.06, 14, 12), materials.jacket, [0, -0.1, 0.58])
  for (const side of [-1, 1]) {
    part(head, new SphereGeometry(0.09, 16, 12), materials.cheek, [side * 0.31, -0.15, 0.46], [1, 0.7, 0.35])
  }

  // Leather cap with ear flaps
  const cap = part(head, new SphereGeometry(CAP_RADIUS, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), materials.graphite)
  cap.rotation.x = CAP_TILT
  for (const side of [-1, 1]) {
    part(head, new CapsuleGeometry(0.17, 0.24, 8, 18), materials.graphite, [side * 0.55, -0.12, -0.04], [0.5, 1, 1])
    part(head, new SphereGeometry(0.045, 12, 10), materials.metal, [side * 0.64, -0.26, 0])
  }

  // Goggles pushed up on the forehead
  const strap = part(head, new TorusGeometry(0.625, 0.04, 10, 48), materials.ink)
  strap.rotation.x = Math.PI / 2 - STRAP_TILT
  const goggles = joint(head, 0, 0.32, 0.56)
  goggles.rotation.x = -STRAP_TILT
  for (const side of [-1, 1]) {
    part(goggles, new TorusGeometry(0.17, 0.045, 12, 30), materials.metal, [side * 0.2, 0, 0])
    part(goggles, new SphereGeometry(0.16, 22, 16), materials.lens, [side * 0.2, 0, 0], [1, 1, 0.35])
  }

  const rest = joint(head, 0, -0.02, 0.555)
  const eyes = [-1, 1].map((side) =>
    part(rest, new SphereGeometry(0.052, 14, 12), materials.pencil, [side * 0.17, 0.02, -0.02], [1, 1.4, 0.5]),
  )
  const mouth = part(rest, new TorusGeometry(0.06, 0.016, 8, 18, Math.PI), materials.pencil, [0, -0.18, -0.02])
  mouth.rotation.z = Math.PI
  const smile = buildSmile(head, materials.pencil, [0, -0.05, 0.575])
  return { rest, eyes, smile }
}

function buildJacket(body, materials) {
  part(body, new RoundedBoxGeometry(1.08, 1.16, 0.74, 5, 0.3), materials.jacket)
  part(body, new RoundedBoxGeometry(0.9, 0.42, 0.66, 4, 0.2), materials.graphite, [0, -0.6, 0])
  const belt = part(body, new TorusGeometry(0.45, 0.06, 10, 36), materials.ink, [0, -0.46, 0], [1, 0.72, 1])
  belt.rotation.x = Math.PI / 2
  part(body, new RoundedBoxGeometry(0.17, 0.14, 0.06, 2, 0.025), materials.metal, [0, -0.46, 0.35])
  // Zip, pocket and a little winged badge
  part(body, new BoxGeometry(0.035, 0.86, 0.02), materials.graphite, [0, 0, 0.372])
  part(body, new RoundedBoxGeometry(0.28, 0.24, 0.04, 2, 0.015), materials.shade, [-0.25, 0.02, 0.365])
  const badge = part(body, new CylinderGeometry(0.055, 0.055, 0.04, 20), materials.accent, [0.25, 0.14, 0.37])
  badge.rotation.x = Math.PI / 2
  part(body, new BoxGeometry(0.28, 0.035, 0.02), materials.accent, [0.25, 0.14, 0.37])
}

/** The scarf and its tail: a chain of short pieces, so a wave can run along it. */
function buildScarf(body, materials) {
  const wrap = part(body, new TorusGeometry(0.36, 0.14, 14, 36), materials.accent, [0, 0.56, 0], [1, 1, 0.85])
  wrap.rotation.x = Math.PI / 2
  const tail = []
  let end = joint(body, 0.34, 0.54, -0.18)
  for (let i = 0; i < SCARF_SEGMENTS; i += 1) {
    const piece = joint(end, i === 0 ? 0 : SCARF_SEGMENT_LENGTH, 0, 0)
    const width = 0.25 + i * 0.025
    part(piece, new BoxGeometry(SCARF_SEGMENT_LENGTH + 0.03, width, 0.04), materials.accent, [SCARF_SEGMENT_LENGTH / 2, 0, 0])
    tail.push(piece)
    end = piece
  }
  return tail
}

/** A folded-paper wing: two facets and a blue tip, hinged at the shoulder blade. */
function buildWing(body, side, materials) {
  const wing = joint(body, side * 0.22, 0.3, -0.44)
  const sheet = joint(wing, 0, 0, 0)
  sheet.scale.x = side
  part(sheet, triangle([[0, 0.26], [1.45, 0.62], [0, -0.2]]), materials.paper)
  part(sheet, triangle([[0, -0.2], [1.45, 0.62], [0.5, -0.52]]), materials.shade)
  part(sheet, triangle([[1.08, 0.53], [1.45, 0.62], [1.12, 0.36]]), materials.accent, [0, 0, 0.012])
  return wing
}

/** Light mode's paper-plane pilot: leather cap, goggles, a streaming scarf and folded-paper wings. */
export function dressPilot(body, head) {
  const materials = createMaterials()
  const { jacket, graphite, ink, shade, paper } = materials
  buildJacket(body, materials)
  const scarf = buildScarf(body, materials)
  const wings = [-1, 1].map((side) => ({ side, hinge: buildWing(body, side, materials) }))
  const { rest, eyes, smile } = buildPilotHead(head, materials)

  return {
    materials,
    armMaterials: { sleeve: jacket, trim: ink, elbow: shade, cuff: graphite, hand: paper },
    legMaterials: { leg: graphite, knee: graphite, trim: ink, boot: ink, sole: shade },
    animate(value, elapsed, isStill) {
      rest.scale.setScalar(visibleScale(1 - value.smile))
      smile.scale.setScalar(visibleScale(value.smile))
      const isBlinking = !isStill && elapsed % BLINK_EVERY_S < BLINK_S
      for (const eye of eyes) eye.scale.y = isBlinking ? 0.15 : 1.4

      // Thrust, the astronaut's jets, is how hard the wings beat and the scarf flies here.
      const effort = Math.max(0, value.thrust)
      const beat = isStill ? 0 : Math.sin(elapsed * 7) * (0.1 + effort * 0.28)
      for (const { side, hinge } of wings) hinge.rotation.set(0, side * (0.35 + beat), side * (0.08 + beat * 0.6))
      scarf.forEach((piece, i) => {
        const wave = isStill ? 0.15 : Math.sin(elapsed * 5.5 - i * 0.9) * (0.16 + effort * 0.1)
        piece.rotation.set(0, wave * 0.7, (i === 0 ? -0.35 + effort * 0.3 : 0) + wave)
      })
    },
  }
}
