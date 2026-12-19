import { PUSH, beatMs, travel } from '../table'

// Successive cards this far apart never line up, so they cover the table evenly.
const GOLDEN_ANGLE = 137.5
const SCATTER_STAGGER = 0.018
const SWIRL_SECONDS = 1.6
const SWIRL_STOPS = [50, 105, 165, 215] // degrees around the table
const SCALE = 0.72
// The table is wider than it is deep. Both are in card heights.
const REACH_X = 0.5
const REACH_Y = 0.32

/**
 * Wash: the cards are spread messily over the table and stirred round with both palms.
 *
 * @param {import('../table').Table} table
 */
export function washTable({ count, height, beat, centredAt }) {
  const place = (index, turned) => {
    const angle = ((index * GOLDEN_ANGLE + turned) * Math.PI) / 180
    const radius = Math.sqrt((index + 0.5) / count)
    const lean = ((index * 67) % 100) - 50
    // The inner cards are pushed in and out as they go round, so paths cross.
    const churn = 1 + Math.sin(((turned + index * 40) * Math.PI) / 180) * 0.18
    return centredAt(
      Math.cos(angle) * radius * churn * height * REACH_X,
      Math.sin(angle) * radius * churn * height * REACH_Y,
      // Cards turn as they are pushed round, half as fast and in alternating directions.
      lean + (index % 2 ? 0.5 : -0.5) * turned,
      SCALE,
    )
  }

  return [
    beat('scatter', beatMs(count, SCATTER_STAGGER, 0.36), (index) => ({
      pose: place(index, 0),
      z: index,
      transition: { ...PUSH, delay: index * SCATTER_STAGGER },
    })),
    beat('swirl', SWIRL_SECONDS * 1000, (index) => ({
      ...travel(
        SWIRL_STOPS.map((turned) => place(index, turned)),
        { duration: SWIRL_SECONDS, ease: ['easeIn', 'linear', 'linear', 'easeOut'] },
      ),
      z: index,
    })),
  ]
}
