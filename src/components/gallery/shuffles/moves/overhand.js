import { SNAP, travel } from '../table'

const PACKET_SIZE = 3
const CHOP_STAGGER = 0.2
const CHOP_FLIGHT = 0.34
const SIDE = 0.5 // of a card width, either side of the middle
const JOG_DEG = 7

/**
 * Overhand: the deck is chopped a few cards at a time from one hand into the other, each packet
 * landing a little crooked, then tapped on the table.
 *
 * @param {import('../table').Table} table
 */
export function overhand({ count, height, width, pileScale: scale, beat }) {
  const packetOf = (index) => Math.floor(index / PACKET_SIZE)
  const packets = Math.ceil(count / PACKET_SIZE)
  const landed = (index) => {
    const side = packetOf(index) % 2 ? 1 : -1
    return { x: -width * SIDE + side * 5, y: height * 0.06 - index * 0.6, rotate: side * JOG_DEG, scale }
  }

  return [
    beat('lift', 320, (index) => ({
      pose: { x: width * SIDE, y: -height * 0.12 - index * 0.6, rotate: 12, scale },
      z: index,
      transition: SNAP,
    })),
    // Packets leave from under the deck, so the pile builds up in the order the cards already have.
    beat('chop', Math.round((packets * CHOP_STAGGER + CHOP_FLIGHT) * 1000), (index) => {
      const overTheTop = { x: 0, y: -height * 0.34, rotate: 4, scale }
      const timing = { duration: CHOP_FLIGHT, delay: packetOf(index) * CHOP_STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([overTheTop, landed(index)], timing), z: index }
    }),
    // Tapped on the table: up, down hard, then square.
    beat('tap', 420, (index) => {
      const at = (y) => ({ x: index * 0.3, y: y - index * 0.6, rotate: 0, scale })
      return { ...travel([at(-height * 0.16), at(height * 0.04)], { duration: 0.4, ease: ['easeOut', 'easeIn'] }), z: index }
    }),
  ]
}
