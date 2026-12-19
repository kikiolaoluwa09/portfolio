import { SNAP, beatMs, travel } from '../table'

const BLOOM_STAGGER = 0.045
const SPIN_SECONDS = 1.1
const SPIN_DEG = 120
const CLOSE_STAGGER = 0.03
const SPIN_STOPS = 3 // points on the curve the outer ring follows
const SCALE = 0.62
// The outer ring: smaller cards, pushed out by this share of a card's height.
const RING_SCALE = 0.4
const RING_REACH = 0.28

/**
 * Circle fan: the deck blooms open into a full wheel, every other card slides out to make a second
 * ring, the rings spin opposite ways, and it folds shut.
 *
 * @param {import('../table').Table} table
 */
export function circleFan({ count, height, beat }) {
  // Cards pivot on their bottom edge; this puts that edge in the middle of the wheel.
  const spoke = (index, rotate, reach = 0) => {
    const radians = (rotate * Math.PI) / 180
    return {
      x: Math.sin(radians) * reach * height,
      y: -height / 2 - Math.cos(radians) * reach * height - index * 0.2,
      rotate,
      scale: reach ? RING_SCALE : SCALE,
    }
  }
  const isOuter = (index) => index % 2 === 1
  const angleOf = (index) => (index / count) * 360 - 180

  return [
    beat('raise', 300, (index) => ({ pose: spoke(index, -180), z: index, transition: SNAP })),
    beat('bloom', beatMs(count, BLOOM_STAGGER, 0.34), (index) => ({
      pose: spoke(index, angleOf(index)),
      z: index,
      transition: { ...SNAP, delay: index * BLOOM_STAGGER },
    })),
    beat('split-rings', 320, (index) => ({
      pose: spoke(index, angleOf(index), isOuter(index) ? RING_REACH : 0),
      z: index,
      transition: SNAP,
    })),
    beat('spin', SPIN_SECONDS * 1000, (index) => {
      const path = Array.from({ length: SPIN_STOPS }, (_, stop) => {
        const turned = (SPIN_DEG * (stop + 1)) / SPIN_STOPS
        return spoke(index, angleOf(index) + (isOuter(index) ? -turned : turned), isOuter(index) ? RING_REACH : 0)
      })
      return { ...travel(path, { duration: SPIN_SECONDS, ease: ['easeIn', 'linear', 'easeOut'] }), z: index }
    }),
    beat('close', beatMs(count, CLOSE_STAGGER, 0.34), (index) => ({
      pose: spoke(index, 0),
      z: index,
      transition: { ...SNAP, delay: index * CLOSE_STAGGER },
    })),
  ]
}
