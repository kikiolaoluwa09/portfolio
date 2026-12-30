// The table every shuffle is performed on: card measurements plus the beats and poses they share.
// Distances are written in card heights or widths, so a shuffle fits every screen: card centres
// stay within about half a card height either side of the middle.

export const SNAP = { type: 'spring', stiffness: 420, damping: 30, mass: 0.7 }
export const PUSH = { type: 'spring', stiffness: 300, damping: 26, mass: 0.7 }

const CARD_ASPECT = 0.68
const PILE_SCALE = 0.94

/**
 * @typedef {{ pose: object, z: number, transition: object }} CardMove
 * @typedef {{ name: string, ms: number, isFaceDown: boolean, stagger?: number, cards?: CardMove[],
 *   sound?: { name: keyof typeof import('../../../lib/shuffleSounds').shuffleSounds, seconds: number } }} Beat
 *   Beats without `cards` use the deck's normal fan pose, and `stagger` delays each card by its
 *   index there. `isFaceDown` is the side showing when the beat ends.
 * @typedef {ReturnType<typeof createTable>} Table
 */

/** Milliseconds for a beat whose last card starts after the stagger and needs `settle` seconds. */
export const beatMs = (count, stagger, settle) => Math.round((count * stagger + settle) * 1000)

/** Gives a run of beats one sound, as long as all of them together. It starts with the first. */
export function withSound(name, [first, ...rest]) {
  const ms = rest.reduce((sum, beat) => sum + beat.ms, first.ms)
  return [{ ...first, sound: { name, seconds: ms / 1000 } }, ...rest]
}

/**
 * A move through several poses, one after the other, starting from wherever the card is.
 *
 * @param {object[]} poses each with x, y, rotate and scale
 * @param {{ duration: number, delay?: number, ease?: string | string[] }} timing
 */
export function travel(poses, timing) {
  const through = (key) => [null, ...poses.map((pose) => pose[key])]
  const alongPath = { ...timing, times: poses.map((_, index) => index / poses.length).concat(1) }
  return {
    pose: { x: through('x'), y: through('y'), rotate: through('rotate'), scale: poses.at(-1).scale },
    transition: {
      default: { duration: timing.duration, delay: timing.delay ?? 0 },
      x: alongPath,
      y: alongPath,
      rotate: alongPath,
    },
  }
}

/**
 * @param {number} count
 * @param {import('../fan').DeckTier} tier
 */
export function createTable(count, tier) {
  const height = tier.cardHeight
  const half = height / 2

  /** @returns {Beat} */
  const beat = (name, ms, card) => ({
    name,
    ms,
    isFaceDown: true,
    cards: Array.from({ length: count }, (_, index) => card(index)),
  })

  /** A squared-up deck: each card a hair above the last, so the pile has some thickness. */
  const squared = (rank) => ({ x: rank * 0.3, y: -rank * 0.6, rotate: 0, scale: PILE_SCALE })

  return {
    count,
    height,
    width: height * CARD_ASPECT,
    pileScale: PILE_SCALE,
    beat,
    squared,

    /** Pose that puts the card's centre at `x`, `y`; cards themselves pivot on their bottom edge. */
    centredAt(x, y, rotate, scale) {
      const radians = (rotate * Math.PI) / 180
      return {
        x: x - half * scale * Math.sin(radians),
        y: y - half + half * scale * Math.cos(radians),
        rotate,
        scale,
      }
    },

    /** Position from -1 (first card) to 1 (last). */
    spread: (rank) => (count > 1 ? (rank / (count - 1)) * 2 - 1 : 0),

    /** Gathers every card into one pile, optionally one after another. */
    square: (name, { transition = SNAP, stagger = 0, settle = 0.28 } = {}) =>
      beat(name, beatMs(count, stagger, settle), (index) => ({
        pose: squared(index),
        z: index,
        transition: { ...transition, delay: index * stagger },
      })),
  }
}
