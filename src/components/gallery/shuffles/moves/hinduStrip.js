import { SNAP, travel } from '../table'

const PACKET_SIZE = 3
const PULL_STAGGER = 0.15
const PULL_SECONDS = 0.32
const SCALE = 0.78
const JOG = 0.03 // sideways untidiness of each landed packet, in card heights

/**
 * Hindu shuffle: the deck is held by its long edges and small packets are pulled away lengthwise,
 * each dropping onto the last.
 *
 * @param {import('../table').Table} table
 */
export function hinduStrip({ count, height, beat, centredAt }) {
  const packetOf = (index) => Math.floor(index / PACKET_SIZE)
  const packets = Math.ceil(count / PACKET_SIZE)
  const held = (index) => centredAt(0, -0.2 * height - index * 0.5, 84, SCALE)

  return [
    beat('hindu-hold', 260, (index) => ({ pose: held(index), z: index, transition: SNAP })),
    // Packets leave from under the deck, so the pile builds up in the order the cards already have.
    beat('hindu-pull', Math.round((packets * PULL_STAGGER + PULL_SECONDS) * 1000), (index) => {
      const side = packetOf(index) % 2 ? 1 : -1
      const drawn = centredAt(side * 0.2 * height, 0.06 * height, 84 + side * 10, SCALE)
      const landed = centredAt(side * JOG * height, 0.24 * height - index * 0.5, 90 + side * 4, SCALE)
      const timing = { duration: PULL_SECONDS, delay: packetOf(index) * PULL_STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([drawn, landed], timing), z: index }
    }),
  ]
}
