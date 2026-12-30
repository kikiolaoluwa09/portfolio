import { shuffleItems } from '../fan'
import { cascade } from './moves/cascade'
import { circleFan } from './moves/circleFan'
import { faroWeave } from './moves/faroWeave'
import { giantFan } from './moves/giantFan'
import { hinduStrip } from './moves/hinduStrip'
import { orbitCut } from './moves/orbitCut'
import { overhand } from './moves/overhand'
import { packetCut } from './moves/packetCut'
import { pileDeal } from './moves/pileDeal'
import { riffleBridge } from './moves/riffleBridge'
import { springArc } from './moves/springArc'
import { washTable } from './moves/washTable'
import { waterfall } from './moves/waterfall'
import { withSound } from './table'

// Keyed by the name of its sound in lib/shuffleSounds.js.
const MOVES = {
  riffleBridge,
  overhand,
  hinduStrip,
  faroWeave,
  washTable,
  pileDeal,
  packetCut,
  orbitCut,
  circleFan,
  giantFan,
  waterfall,
  cascade,
  springArc,
}

/** Every technique a shuffle can be made of, with its sound. Each can follow any other without a pause. */
export const TECHNIQUES = Object.entries(MOVES).map(
  ([sound, move]) =>
    (table) =>
      withSound(sound, move(table)),
)

const LENGTHS = [2, 3, 4, 5]
const MAX_MS = 7000
const MAX_ATTEMPTS = 60

/**
 * @typedef {(table: import('./table').Table) => import('./table').Beat[]} Technique
 * @typedef {{ played: Set<string>, last: Technique[] }} History
 */

/** @returns {History} */
export const createHistory = () => ({ played: new Set(), last: [] })

const totalMs = (beats) => beats.reduce((sum, { ms }) => sum + ms, 0)

/** The same techniques in another order still count as the same shuffle. */
const keyOf = (techniques) =>
  techniques
    .map((technique) => TECHNIQUES.indexOf(technique))
    .sort((a, b) => a - b)
    .join('-')

/**
 * Composes a new shuffle at random. The rules:
 *
 * 1. It chains two to five techniques, and never as many as the shuffle before it.
 * 2. No technique appears twice in one shuffle.
 * 3. It doesn't open with the technique the last one opened or closed with.
 * 4. No two shuffles in a visit use the same set of techniques.
 * 5. It fits in `MAX_MS`, so a long one is made of quick techniques.
 *
 * Only one shuffle ever runs at a time: `useDeckShuffle` won't start another until it is over.
 *
 * @param {import('./table').Table} table
 * @param {History} history kept between shuffles, and added to by this
 * @returns {import('./table').Beat[]}
 */
export function composeShuffle(table, history) {
  const { played, last } = history
  const lengths = LENGTHS.filter((length) => length !== last.length)
  const openers = TECHNIQUES.filter((technique) => technique !== last[0] && technique !== last.at(-1))

  let techniques
  let beats
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const length = lengths[Math.floor(Math.random() * lengths.length)]
    const opener = openers[Math.floor(Math.random() * openers.length)]
    const others = shuffleItems(TECHNIQUES.filter((technique) => technique !== opener))
    techniques = [opener, ...others.slice(0, length - 1)]
    beats = techniques.flatMap((technique) => technique(table))
    if (!played.has(keyOf(techniques)) && totalMs(beats) <= MAX_MS) break
  }

  // Running out of attempts would take a visitor who has seen nearly every set that fits; the last
  // one drawn is then allowed through, so Shuffle always works.
  played.add(keyOf(techniques))
  history.last = techniques
  return beats
}
