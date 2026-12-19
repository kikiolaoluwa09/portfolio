import { PUSH, SNAP, beatMs, travel } from '../table'

const FALL_STAGGER = 0.06
const FALL_SECONDS = 0.42
const RIBBON_STAGGER = 0.022
const WAVE_STAGGER = 0.05
const WAVE_SECONDS = 0.44
const SWEEP_STAGGER = 0.02
const SCALE = 0.66

/**
 * Waterfall and ribbon: the deck is held high and pours down card by card, is spread into a
 * ribbon across the table, a wave runs along it, and it is swept up again.
 *
 * @param {import('../table').Table} table
 */
export function waterfall({ count, height, beat, centredAt, spread, square }) {
  const ribbon = (index, lift = 0) => {
    const t = spread(index)
    return centredAt(t * height * 0.5, (0.06 * t * t - lift) * height, t * 8, SCALE)
  }

  return [
    beat('raise', 320, (index) => ({
      pose: centredAt(0, -height * 0.42 - index * 0.5, -6, SCALE),
      z: index,
      transition: SNAP,
    })),
    beat('pour', beatMs(count, FALL_STAGGER, FALL_SECONDS), (index) => {
      // Falling cards flutter to alternate sides.
      const side = index % 2 ? 1 : -1
      const midAir = centredAt(side * height * 0.12, 0, side * 16, SCALE)
      const landed = centredAt(0, height * 0.36 - index * 0.5, side * 2, SCALE)
      const timing = { duration: FALL_SECONDS, delay: index * FALL_STAGGER, ease: ['easeIn', 'linear'] }
      return { ...travel([midAir, landed], timing), z: index }
    }),
    beat('ribbon', beatMs(count, RIBBON_STAGGER, 0.36), (index) => ({
      pose: ribbon(index),
      z: index,
      transition: { ...PUSH, delay: index * RIBBON_STAGGER },
    })),
    beat('wave', beatMs(count, WAVE_STAGGER, WAVE_SECONDS), (index) => ({
      ...travel([ribbon(index, 0.26), ribbon(index)], {
        duration: WAVE_SECONDS,
        delay: index * WAVE_STAGGER,
        ease: ['easeOut', 'easeIn'],
      }),
      z: index,
    })),
    square('sweep', { stagger: SWEEP_STAGGER, settle: 0.32 }),
  ]
}
