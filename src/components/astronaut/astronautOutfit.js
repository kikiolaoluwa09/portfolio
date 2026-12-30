import {
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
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

const STAR_POINTS = 8

// White, ice blue and near-black only, like a comic print: ink lines between white parts, and ice
// for everything in shade.
const createMaterials = () => ({
  // A thin clear coat, like a vinyl toy: highlights slide over it as it turns.
  suit: new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
  glove: new MeshPhysicalMaterial({ color: '#e6f4fc', roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
  ice: new MeshStandardMaterial({ color: '#9fd3f0', roughness: 0.65 }),
  metal: new MeshStandardMaterial({ color: '#c4dcec', roughness: 0.35, metalness: 0.5 }),
  ink: new MeshStandardMaterial({ color: '#0d1b2a', roughness: 0.55 }),
  visor: new MeshPhysicalMaterial({ color: '#050b14', roughness: 0.1, metalness: 0.5, clearcoat: 1 }),
  glow: new MeshBasicMaterial({ color: '#ffffff' }),
  shine: new MeshBasicMaterial({ color: '#9fd3f0', transparent: true, opacity: 0.75 }),
  lamp: new MeshBasicMaterial({ color: '#8fdcff' }),
  flame: new MeshBasicMaterial({ color: '#7fd0f7', transparent: true, opacity: 0.85, depthWrite: false }),
  flameCore: new MeshBasicMaterial({ color: '#f0f9ff', transparent: true, opacity: 0.95, depthWrite: false }),
})

/** The four-pointed glint on the visor. */
function starGeometry() {
  const shape = new Shape()
  for (let i = 0; i < STAR_POINTS; i += 1) {
    const radius = i % 2 ? 0.055 : 0.27
    const angle = (i / STAR_POINTS) * Math.PI * 2
    const point = [Math.cos(angle) * radius, Math.sin(angle) * radius]
    if (i === 0) shape.moveTo(...point)
    else shape.lineTo(...point)
  }
  return new ShapeGeometry(shape)
}

function buildHelmet(head, materials) {
  const helmet = joint(head, 0, 0.52, 0)
  part(helmet, new SphereGeometry(0.64, 40, 28), materials.suit)
  part(helmet, new SphereGeometry(0.54, 40, 28), materials.visor, [0, -0.01, 0.2], [1, 0.86, 0.93])
  part(helmet, new TorusGeometry(0.52, 0.055, 12, 48), materials.metal, [0, -0.01, 0.3], [1, 0.87, 1])
  for (const side of [-1, 1]) {
    const cap = part(helmet, new CylinderGeometry(0.17, 0.17, 0.12, 24), materials.ink, [side * 0.62, 0, 0])
    cap.rotation.z = Math.PI / 2
  }
  part(helmet, new CylinderGeometry(0.018, 0.018, 0.3, 8), materials.metal, [0.56, 0.36, -0.05])
  part(helmet, new SphereGeometry(0.05, 12, 10), materials.lamp, [0.56, 0.53, -0.05])

  // A window's reflection curving round the visor's edge, and an ink stripe over the crown.
  const shine = part(helmet, new TorusGeometry(0.4, 0.028, 8, 28, 1.1), materials.shine, [0, -0.01, 0.56], [1, 0.87, 1])
  shine.rotation.z = 2.35
  part(helmet, new SphereGeometry(0.035, 10, 8), materials.shine, [-0.37, -0.1, 0.55])
  const stripe = part(helmet, new TorusGeometry(0.635, 0.03, 8, 40, 2), materials.ice)
  stripe.rotation.set(0, Math.PI / 2, 0.75)

  const star = part(helmet, starGeometry(), materials.glow, [0.17, 0.13, 0.71])
  const smile = buildSmile(helmet, materials.glow, [0, -0.02, 0.715])
  return { star, smile }
}

function buildTorso(body, materials) {
  part(body, new RoundedBoxGeometry(1.08, 1.16, 0.74, 5, 0.3), materials.suit)
  const collar = part(body, new TorusGeometry(0.36, 0.085, 12, 36), materials.metal, [0, 0.58, 0])
  collar.rotation.x = Math.PI / 2
  const belt = part(body, new TorusGeometry(0.45, 0.06, 10, 36), materials.ink, [0, -0.46, 0], [1, 0.72, 1])
  belt.rotation.x = Math.PI / 2
  part(body, new RoundedBoxGeometry(0.9, 0.42, 0.66, 4, 0.2), materials.suit, [0, -0.6, 0])

  // Chest pack: dial, warning lamp and a row of switches.
  part(body, new RoundedBoxGeometry(0.66, 0.44, 0.2, 4, 0.07), materials.metal, [0, 0.06, 0.4])
  const dial = part(body, new CylinderGeometry(0.1, 0.1, 0.05, 24), materials.ink, [0.18, 0.1, 0.51])
  dial.rotation.x = Math.PI / 2
  const lamp = part(body, new CircleGeometry(0.045, 16), materials.lamp, [0.18, -0.08, 0.506])
  for (let i = 0; i < 3; i += 1) {
    part(body, new RoundedBoxGeometry(0.24, 0.045, 0.04, 2, 0.015), materials.ink, [-0.14, 0.17 - i * 0.1, 0.505])
  }

  // Life-support pack, rising behind the helmet.
  part(body, new RoundedBoxGeometry(1.12, 1.5, 0.5, 4, 0.16), materials.ice, [0, 0.22, -0.56])
  part(body, new RoundedBoxGeometry(1.16, 0.14, 0.54, 3, 0.05), materials.ink, [0, 0.6, -0.56])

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

/** Dark mode's spacewalker: helmet with a starry visor, chest pack and a thruster pack. */
export function dressAstronaut(body, head) {
  const materials = createMaterials()
  const { suit, ink, ice, metal, glove } = materials
  const { flames, lamp } = buildTorso(body, materials)
  const { star, smile } = buildHelmet(head, materials)

  return {
    materials,
    armMaterials: { sleeve: suit, trim: ink, elbow: ice, cuff: metal, hand: glove },
    legMaterials: { leg: suit, knee: ice, trim: ink, boot: suit, sole: ice },
    animate(value, elapsed, isStill) {
      const twinkle = isStill ? 1 : 0.9 + Math.sin(elapsed * 2.6) * 0.15
      star.scale.setScalar(visibleScale((1 - value.smile) * twinkle))
      star.rotation.z = isStill ? 0 : Math.sin(elapsed * 1.3) * 0.2
      smile.scale.setScalar(visibleScale(value.smile))
      lamp.visible = isStill || Math.sin(elapsed * 3.1) > -0.3
      const flicker = isStill ? 1 : 0.9 + Math.sin(elapsed * 41) * 0.12
      for (const flame of flames) flame.scale.set(1, visibleScale(value.thrust * flicker), 1)
    },
  }
}
