// Physically-inspired refraction map for the LiquidGlass component.
//
// The glass is modelled as a slab whose edge (the "bezel") curves down to the
// rim. A ray looking straight through the glass is bent by Snell's law where
// the surface is sloped; the bend becomes a 2D offset. On top of that, the
// whole surface acts as a weak lens (magnification). Offsets are encoded into
// the R (x) and G (y) channels of an image read by an SVG <feDisplacementMap>.

const PROFILE_SAMPLES = 128
const NEUTRAL = 128 // channel value meaning "no displacement"

// Keeps derivatives finite exactly at the rim, where both profiles are vertical.
const EDGE_EPSILON = 1e-3

// Caps relative to the element's shorter side, so small buttons never bend past their own centre.
const MAX_BEZEL_RATIO = 0.42
const MAX_THICKNESS_RATIO = 0.35

/**
 * Surface slope dh/dx for each profile, x ∈ (0, 1] measured inward from the rim.
 * - squircle: h = (1 − (1 − x)⁴)^¼ — flat quickly, bends only the outer rim.
 * - circle:   h = √(1 − (1 − x)²)  — rounded cap, bends across the whole bezel.
 */
const SLOPES = {
  squircle: (x) => Math.pow(1 - x, 3) / Math.pow(1 - Math.pow(1 - x, 4), 0.75),
  circle: (x) => (1 - x) / Math.sqrt(1 - Math.pow(1 - x, 2)),
}

const mapCache = new Map()

/**
 * Lateral displacement (px) for each sampled distance from the rim, 0..bezel.
 * Index 0 is the rim; the last index is where the bezel meets the flat top (≈0).
 */
export function refractionProfile({ bezel, thickness, ior, profile }) {
  const slopeAt = SLOPES[profile] ?? SLOPES.circle
  const table = new Float32Array(PROFILE_SAMPLES)
  for (let i = 0; i < PROFILE_SAMPLES; i += 1) {
    const x = Math.max(i / (PROFILE_SAMPLES - 1), EDGE_EPSILON)
    const normalAngle = Math.atan((thickness / bezel) * slopeAt(x))
    const refractedAngle = Math.asin(Math.sin(normalAngle) / ior)
    table[i] = thickness * Math.tan(normalAngle - refractedAngle)
  }
  return table
}

/**
 * Signed distance from (px, py) to a rounded rectangle of size w×h and corner
 * radius r (negative inside), plus the outward unit normal at the closest edge.
 */
export function roundedRectSdf(px, py, w, h, r) {
  const cx = px - w / 2
  const cy = py - h / 2
  const qx = Math.abs(cx) - (w / 2 - r)
  const qy = Math.abs(cy) - (h / 2 - r)
  const ox = Math.max(qx, 0)
  const oy = Math.max(qy, 0)
  const outside = Math.hypot(ox, oy)
  const distance = outside + Math.min(Math.max(qx, qy), 0) - r

  let nx
  let ny
  if (qx > 0 && qy > 0) {
    nx = (ox / outside) * Math.sign(cx)
    ny = (oy / outside) * Math.sign(cy)
  } else if (qx > qy) {
    nx = Math.sign(cx) || 1
    ny = 0
  } else {
    nx = 0
    ny = Math.sign(cy) || 1
  }
  return { distance, nx, ny }
}

/**
 * Builds (and caches) the displacement map for one glass shape.
 * Sizes are in CSS px, which is what feDisplacementMap expects in user space.
 *
 * @param {{ width: number, height: number, radius: number | 'pill', bezel: number,
 *   thickness: number, ior: number, profile: 'circle' | 'squircle', magnify: number }} options
 * @returns {{ url: string, scale: number }} `url` is a PNG data URL; `scale` is
 *   the feDisplacementMap scale that maps the encoded range back to pixels.
 */
export function createDisplacementMap({ width, height, radius, bezel, thickness, ior, profile, magnify }) {
  const minSide = Math.min(width, height)
  const r = Math.min(radius === 'pill' ? Infinity : radius, width / 2, height / 2)
  const b = Math.max(1, Math.min(bezel, minSide * MAX_BEZEL_RATIO, minSide / 2 - 1))
  const t = Math.max(1, Math.min(thickness, minSide * MAX_THICKNESS_RATIO))
  const key = [width, height, r, b, t, ior, profile, magnify].join('x')
  const cached = mapCache.get(key)
  if (cached) return cached

  const table = refractionProfile({ bezel: b, thickness: t, ior, profile })
  // Magnification m: sample at c + (p − c)/(1 + m), i.e. offset −(p − c)·m/(1 + m).
  const lens = magnify > 0 ? magnify / (1 + magnify) : 0
  const centerX = width / 2
  const centerY = height / 2

  // Pass 1: float offsets (px). Every offset points inward, so samples stay
  // inside the filter region and the rim never shows an empty fringe.
  const offsets = new Float32Array(width * height * 2)
  let maxOffset = 0
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const px = x + 0.5
      const py = y + 0.5
      const { distance, nx, ny } = roundedRectSdf(px, py, width, height, r)
      const depth = -distance
      if (depth < 0) continue

      let dx = -(px - centerX) * lens
      let dy = -(py - centerY) * lens
      if (depth < b) {
        const index = Math.min(PROFILE_SAMPLES - 1, Math.round((depth / b) * (PROFILE_SAMPLES - 1)))
        dx -= nx * table[index]
        dy -= ny * table[index]
      }

      const i = (y * width + x) * 2
      offsets[i] = dx
      offsets[i + 1] = dy
      maxOffset = Math.max(maxOffset, Math.abs(dx), Math.abs(dy))
    }
  }

  // Pass 2: encode relative to the true maximum for full 8-bit precision.
  const range = maxOffset || 1
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const image = context.createImageData(width, height)
  const { data } = image
  for (let p = 0; p < width * height; p += 1) {
    data[p * 4] = NEUTRAL + Math.round((offsets[p * 2] / range) * 127)
    data[p * 4 + 1] = NEUTRAL + Math.round((offsets[p * 2 + 1] / range) * 127)
    data[p * 4 + 2] = NEUTRAL
    data[p * 4 + 3] = 255
  }
  context.putImageData(image, 0, 0)

  const result = { url: canvas.toDataURL('image/png'), scale: range * 2 }
  mapCache.set(key, result)
  return result
}
