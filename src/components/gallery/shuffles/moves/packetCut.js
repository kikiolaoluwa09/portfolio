import { SNAP, travel } from '../table'

const PACKETS = 4
const SCALE = 0.62
const GAP = 0.32 // between packet centres, in card heights
const DEAL_STAGGER = 0.13
const CROSS_SECONDS = 0.62
const STACK_STAGGER = 0.2
const STACK_FLIGHT = 0.34
// Where each packet goes when they change places; also the order they are stacked in.
const SWAPPED = [2, 0, 3, 1]

/**
 * Four-packet cut, as a croupier does it: the deck is cut into a row of piles, the piles trade
 * places over and under each other, then they are stacked in their new order.
 *
 * @param {import('../table').Table} table
 */
export function packetCut({ count, height, beat, centredAt }) {
  const packetOf = (index) => Math.floor((index * PACKETS) / count)
  const inRow = (index, place, y = 0) =>
    centredAt((place - (PACKETS - 1) / 2) * GAP * height, y - index * 0.4, 0, SCALE)

  const stackPlace = (index) => SWAPPED[packetOf(index)]
  const stacked = Array.from({ length: count }, (_, index) => index).sort(
    (a, b) => stackPlace(a) - stackPlace(b) || a - b,
  )

  return [
    beat('cut', Math.round((PACKETS * DEAL_STAGGER + 0.3) * 1000), (index) => ({
      pose: inRow(index, packetOf(index)),
      z: index,
      transition: { ...SNAP, delay: packetOf(index) * DEAL_STAGGER },
    })),
    beat('trade-places', CROSS_SECONDS * 1000 + 120, (index) => {
      const to = stackPlace(index)
      const packet = packetOf(index)
      const arc = (packet % 2 ? -0.34 : 0.34) * height
      const timing = { duration: CROSS_SECONDS, ease: ['easeOut', 'easeIn'] }
      return { ...travel([inRow(index, (packet + to) / 2, arc), inRow(index, to)], timing), z: index }
    }),
    beat('stack', Math.round((PACKETS * STACK_STAGGER + STACK_FLIGHT) * 1000), (index) => {
      const place = stackPlace(index)
      const above = centredAt(0, -height * 0.3, 0, SCALE)
      const timing = { duration: STACK_FLIGHT, delay: place * STACK_STAGGER, ease: ['easeOut', 'easeIn'] }
      return { ...travel([above, centredAt(0, -place * 2, 0, SCALE)], timing), z: stacked.indexOf(index) }
    }),
  ]
}
