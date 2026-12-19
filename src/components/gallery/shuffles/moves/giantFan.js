import { PUSH, SNAP, beatMs } from '../table'

const OPEN_STAGGER = 0.03
const CLOSE_STAGGER = 0.022
const BREATHE_STAGGER = 0.018
const MAX_ANGLE = 62
const SCALE = 0.6
// In card heights: where the fan is held, and how far out every other card is pushed.
const PIVOT_Y = -0.06
const REACH = 0.26

/**
 * Giant fan: a half-woven deck opens into a fan twice the usual height, its long and short cards
 * trade places, and it folds shut.
 *
 * @param {import('../table').Table} table
 */
export function giantFan({ count, height, beat, spread }) {
  const ray = (index, reach, openness = 1) => {
    const angle = spread(index) * MAX_ANGLE * openness
    const radians = (angle * Math.PI) / 180
    const out = reach * height
    return { x: Math.sin(radians) * out, y: PIVOT_Y * height - Math.cos(radians) * out, rotate: angle, scale: SCALE }
  }
  const reachOf = (index, isSwapped) => ((index % 2 === 0) !== isSwapped ? REACH : 0)

  return [
    beat('fan-open', beatMs(count, OPEN_STAGGER, 0.36), (index) => ({
      pose: ray(index, reachOf(index, false)),
      z: index,
      transition: { ...SNAP, delay: index * OPEN_STAGGER },
    })),
    beat('fan-breathe', beatMs(count, BREATHE_STAGGER, 0.42), (index) => ({
      pose: ray(index, reachOf(index, true)),
      z: index,
      transition: { ...PUSH, delay: index * BREATHE_STAGGER },
    })),
    beat('fan-close', beatMs(count, CLOSE_STAGGER, 0.3), (index) => ({
      pose: ray(index, 0, 0),
      z: index,
      transition: { ...SNAP, delay: (count - 1 - index) * CLOSE_STAGGER },
    })),
  ]
}
