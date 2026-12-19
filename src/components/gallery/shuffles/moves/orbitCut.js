import { SNAP, travel } from '../table'

const PACKETS = 3
const ORBIT_SECONDS = 1
const STOPS = 4 // points the path is drawn through; more is rounder
const SCALE = 0.62
const RADIUS = { x: 0.36, y: 0.2 } // in card heights

/**
 * False cut: three packets break apart, circle each other while turning over their own centres,
 * and close up again. It looks like a thorough mix and changes nothing, as a card sharp's does.
 *
 * @param {import('../table').Table} table
 */
export function orbitCut({ count, height, beat, centredAt }) {
  const packetOf = (index) => Math.floor((index * PACKETS) / count)
  const onOrbit = (index, progress) => {
    const angle = (packetOf(index) / PACKETS + progress) * 2 * Math.PI - Math.PI / 2
    return centredAt(
      Math.cos(angle) * RADIUS.x * height,
      Math.sin(angle) * RADIUS.y * height - index * 0.4,
      progress * 360,
      SCALE,
    )
  }

  return [
    beat('orbit-break', 260, (index) => ({ pose: onOrbit(index, 0), z: index, transition: SNAP })),
    beat('orbit', ORBIT_SECONDS * 1000, (index) => ({
      ...travel(
        Array.from({ length: STOPS }, (_, stop) => onOrbit(index, (stop + 1) / STOPS)),
        { duration: ORBIT_SECONDS, ease: ['easeIn', 'linear', 'linear', 'easeOut'] },
      ),
      z: index,
    })),
    // A full turn looks the same as none, so this unwinds it without moving anything.
    beat('orbit-reset', 40, (index) => ({ pose: onOrbit(index, 0), z: index, transition: { duration: 0 } })),
  ]
}
