import { SNAP, beatMs, travel } from '../table'

const STAGGER = 0.032
const FLIGHT = 0.4

/**
 * Spring: the deck jumps card by card from one hand to the other (the joker's flourish).
 *
 * @param {import('../table').Table} table
 */
export function springArc({ count, height, width, pileScale: scale, beat }) {
  const inHand = (index, side) => ({
    x: side * width * 0.6,
    y: height * 0.1 - index * 0.6,
    rotate: side * 14,
    scale,
  })

  return [
    beat('to-hand', 260, (index) => ({ pose: inHand(index, -1), z: index, transition: SNAP })),
    beat('spring', beatMs(count, STAGGER, FLIGHT), (index) => {
      const top = { x: 0, y: -height * 0.42, rotate: 0, scale }
      const timing = { duration: FLIGHT, delay: index * STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([top, inHand(index, 1)], timing), z: index }
    }),
  ]
}
