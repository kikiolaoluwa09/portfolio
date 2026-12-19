import { PUSH, SNAP, beatMs, travel } from '../table'

const STRETCH_STAGGER = 0.018
const DROP_STAGGER = 0.03
const DROP_SECONDS = 0.36
const SCALE = 0.62
const REACH = 0.38 // above and below the middle, in card heights
const WEAVE = 0.1

/**
 * Cascade: the deck is drawn out into a tall, swaying column between two hands, then the upper
 * hand lets go and it pours down into the lower one.
 *
 * @param {import('../table').Table} table
 */
export function cascade({ count, height, beat, centredAt, spread }) {
  const inColumn = (index) => {
    const t = spread(index)
    return centredAt(Math.sin(t * Math.PI) * WEAVE * height, t * REACH * height, Math.cos(t * Math.PI) * 10, SCALE)
  }

  return [
    beat('cascade-lift', 240, (index) => ({
      pose: centredAt(0, -REACH * height - index * 0.4, 0, SCALE),
      z: index,
      transition: SNAP,
    })),
    beat('cascade-stretch', beatMs(count, STRETCH_STAGGER, 0.36), (index) => ({
      pose: inColumn(index),
      z: index,
      transition: { ...PUSH, delay: (count - 1 - index) * STRETCH_STAGGER },
    })),
    beat('cascade-drop', beatMs(count, DROP_STAGGER, DROP_SECONDS), (index) => {
      const order = count - 1 - index // the lowest card lands first
      const sway = centredAt((index % 2 ? 1 : -1) * 0.14 * height, 0.1 * height, (index % 2 ? 1 : -1) * 14, SCALE)
      const landed = centredAt(0, REACH * height - order * 0.4, 0, SCALE)
      const timing = { duration: DROP_SECONDS, delay: order * DROP_STAGGER, ease: ['easeIn', 'easeOut'] }
      return { ...travel([sway, landed], timing), z: index }
    }),
  ]
}
