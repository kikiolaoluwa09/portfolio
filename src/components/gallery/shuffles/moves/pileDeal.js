import { travel } from '../table'

const PILES = 5
const SCALE = 0.5
const DEAL_STAGGER = 0.065
const DEAL_SECONDS = 0.32
const STACK_STAGGER = 0.14
const STACK_SECONDS = 0.34
// Piles sit on a ring, wider than it is tall. In card heights.
const RING = { x: 0.42, y: 0.25 }
// Skipping round the ring mixes the piles as they are stacked.
const PICKUP_STEP = 2

/**
 * Pile shuffle: the deck is dealt one card at a time into a ring of piles, which are then thrown
 * back on top of each other.
 *
 * @param {import('../table').Table} table
 */
export function pileDeal({ count, height, beat, centredAt }) {
  const pileOf = (index) => index % PILES
  const pickupOf = (index) => (pileOf(index) * PICKUP_STEP) % PILES
  const atPile = (index) => {
    const angle = (pileOf(index) / PILES) * 2 * Math.PI - Math.PI / 2
    const depth = Math.floor(index / PILES)
    return centredAt(
      Math.cos(angle) * RING.x * height,
      Math.sin(angle) * RING.y * height - depth * 2,
      (pileOf(index) - 2) * 6 + depth * 4,
      SCALE,
    )
  }
  const pickupOrder = Array.from({ length: count }, (_, index) => index).sort(
    (a, b) => pickupOf(a) - pickupOf(b) || a - b,
  )

  return [
    beat('pile-deal', Math.round((count * DEAL_STAGGER + DEAL_SECONDS) * 1000), (index) => {
      const landed = atPile(index)
      const above = { x: landed.x * 0.6, y: landed.y - 0.18 * height, rotate: landed.rotate - 60, scale: SCALE }
      const timing = { duration: DEAL_SECONDS, delay: index * DEAL_STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([above, landed], timing), z: index }
    }),
    beat('pile-stack', Math.round((PILES * STACK_STAGGER + STACK_SECONDS) * 1000), (index) => {
      const rank = pickupOrder.indexOf(index)
      const over = centredAt(0, -0.32 * height, 0, SCALE)
      const timing = { duration: STACK_SECONDS, delay: pickupOf(index) * STACK_STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([over, centredAt(0, -rank * 0.5, 0, SCALE)], timing), z: rank }
    }),
  ]
}
