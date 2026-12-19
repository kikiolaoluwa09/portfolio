import { PUSH, SNAP, beatMs } from '../table'

const ZIP_STAGGER = 0.032
const SCALE = 0.66

/**
 * Faro, the "zipper": two equal halves meet end to end and interlace one card at a time from one
 * corner, then are pushed flush.
 *
 * @param {import('../table').Table} table
 */
export function faroWeave({ count, height, beat, centredAt, squared }) {
  const half = Math.ceil(count / 2)
  const isFirst = (index) => index < half
  const rankOf = (index) => (isFirst(index) ? index * 2 : (index - half) * 2 + 1)

  /** `gap` is how far each half's centre is from the middle, in card heights. */
  const apart = (index, gap, lean) => {
    const side = isFirst(index) ? -1 : 1
    return centredAt(0, side * gap * height - rankOf(index) * 0.4, side * lean, SCALE)
  }

  return [
    beat('faro-halves', 280, (index) => ({ pose: apart(index, 0.4, 7), z: index, transition: SNAP })),
    beat('faro-zip', beatMs(count, ZIP_STAGGER, 0.26), (index) => {
      const rank = rankOf(index)
      return { pose: apart(index, 0.2, 0), z: rank, transition: { ...PUSH, delay: rank * ZIP_STAGGER } }
    }),
    beat('faro-push', 280, (index) => ({ pose: squared(rankOf(index)), z: rankOf(index), transition: PUSH })),
  ]
}
