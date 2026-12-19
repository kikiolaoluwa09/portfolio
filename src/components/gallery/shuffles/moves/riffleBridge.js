import { PUSH, SNAP, beatMs } from '../table'

const RIFFLE_STAGGER = 0.028
const FALL_STAGGER = 0.015

/**
 * Riffle and bridge: two halves interleave at the corners, arch, and fall flat in a quick cascade.
 *
 * @param {import('../table').Table} table
 */
export function riffleBridge({ count, height, width, pileScale: scale, beat, squared, spread }) {
  const half = Math.ceil(count / 2)
  const sideOf = (index) => (index < half ? -1 : 1)
  // The packets fall together one card at a time: left, right, left...
  const rankOf = (index) => (index < half ? index * 2 : (index - half) * 2 + 1)

  return [
    beat('split', 240, (index) => {
      const side = sideOf(index)
      const depth = index < half ? index : index - half
      return {
        pose: { x: side * width * 0.56, y: -depth * 0.8, rotate: side * 9, scale },
        z: index,
        transition: SNAP,
      }
    }),
    // The corners interleave first; the bridge pushes the packets together.
    beat('riffle', beatMs(count, RIFFLE_STAGGER, 0.2), (index) => {
      const rank = rankOf(index)
      const side = sideOf(index)
      return {
        pose: { x: side * width * 0.2, y: -rank * 0.6, rotate: side * 5, scale },
        z: rank,
        transition: { ...SNAP, delay: rank * RIFFLE_STAGGER },
      }
    }),
    beat('bridge', 320, (index) => {
      const t = spread(rankOf(index))
      return {
        pose: { x: t * width * 0.42, y: -(1 - t * t) * height * 0.2, rotate: t * 22, scale },
        z: rankOf(index),
        transition: PUSH,
      }
    }),
    beat('bridge-fall', beatMs(count, FALL_STAGGER, 0.22), (index) => {
      const rank = rankOf(index)
      return { pose: squared(rank), z: rank, transition: { ...SNAP, delay: rank * FALL_STAGGER } }
    }),
  ]
}
