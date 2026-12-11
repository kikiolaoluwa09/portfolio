// Physically-inspired refraction map for the LiquidGlass component.
//
// The glass is modelled as a slab whose edge (the "bezel") curves down like a
// squircle. A ray looking straight through the glass is bent by Snell's law
// where the surface is sloped; the bend becomes a 2D offset, encoded into the
// R (x) and G (y) channels of an image that an SVG <feDisplacementMap> reads.
// The flat centre has no slope, so it stays perfectly clear.

const PROFILE_SAMPLES = 128
const NEUTRAL = 128 // channel value meaning "no displacement"

// Keeps the derivative finite exactly at the edge, where the profile is vertical.
const EDGE_EPSILON = 1e-3

const mapCache = new Map()

/** Convex squircle height profile: 0 at the outer edge, 1 where the bezel meets the flat top. */
export function surfaceProfile(x) {
  return Math.pow(1 - Math.pow(1 - x, 4), 0.25)
}

/** d/dx of surfaceProfile. */
function surfaceSlope(x) {
  const t = Math.max(x, EDGE_EPSILON)
  const inner = 1 - Math.pow(1 - t, 4)
  return Math.pow(1 - t, 3) / Math.pow(inner, 0.75)
}

/**
 * Lateral displacement (px) for each sampled distance from the edge, 0..bezel.
 * Index 0 is the outer edge; the last index is the flat region (≈0).
 */
export function refractionProfile({ bezel, thickness, ior }) {
  const profile = new Float32Array(PROFILE_SAMPLES)
  for (let i = 0; i < PROFILE_SAMPLES; i += 1) {
    const x = i / (PROFILE_SAMPLES - 1)
    const slope = (thickness / bezel) * surfaceSlope(x)
    const normalAngle = Math.atan(slope)
    const refractedAngle = Math.asin(Math.sin(normalAngle) / ior)
    profile[i] = thickness * Math.tan(normalAngle - refractedAngle)
  }
  return profile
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
 * @returns {{ url: string, scale: number }} `url` is a PNG data URL; `scale` is
 *   the feDisplacementMap scale that maps the encoded range back to pixels.
 */
export function createDisplacementMap({ width, height, radius, bezel, thickness, ior }) {
  const r = Math.min(radius === 'pill' ? Infinity : radius, width / 2, height / 2)
  const b = Math.max(1, Math.min(bezel, Math.min(width, height) / 2 - 1))
  const key = [width, height, r, b, thickness, ior].join('x')
  const cached = mapCache.get(key)
  if (cached) return cached

  const profile = refractionProfile({ bezel: b, thickness, ior })
  const maxDisplacement = profile[0] || 1

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const image = context.createImageData(width, height)
  const { data } = image

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * 4
      const { distance, nx, ny } = roundedRectSdf(x + 0.5, y + 0.5, width, height, r)
      const depth = -distance // px inside the edge

      let dx = 0
      let dy = 0
      if (depth >= 0 && depth < b) {
        const index = Math.min(PROFILE_SAMPLES - 1, Math.round((depth / b) * (PROFILE_SAMPLES - 1)))
        const magnitude = profile[index] / maxDisplacement
        // Sample inward: the rim shows background pulled from inside the glass,
        // which also keeps every sample within the filter region (no empty fringes).
        dx = -nx * magnitude
        dy = -ny * magnitude
      }

      data[offset] = NEUTRAL + Math.round(dx * 127)
      data[offset + 1] = NEUTRAL + Math.round(dy * 127)
      data[offset + 2] = NEUTRAL
      data[offset + 3] = 255
    }
  }

  context.putImageData(image, 0, 0)
  const result = { url: canvas.toDataURL('image/png'), scale: maxDisplacement * 2 }
  mapCache.set(key, result)
  return result
}
