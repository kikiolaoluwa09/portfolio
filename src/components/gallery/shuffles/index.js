import { composeShuffle } from './rules'
import { beatMs, createTable } from './table'

export { createHistory } from './rules'

// Seconds between one card and the next.
const TURNOVER_STAGGER = 0.024
const DEAL_STAGGER = 0.05

/**
 * Beats of one performance: the spread turns face down and squares up, a newly composed shuffle
 * runs (see `rules.js`), and the deck is dealt back out face up. Every card is face down in
 * between, so the real reorder can happen unseen.
 *
 * @param {import('./rules').History} history
 * @param {number} count
 * @param {import('../fan').DeckTier} tier
 * @returns {import('./table').Beat[]}
 */
export function shuffleSteps(history, count, tier) {
  const table = createTable(count, tier)
  return [
    { name: 'turn-over', ms: beatMs(count, TURNOVER_STAGGER, 0.36), isFaceDown: true, stagger: TURNOVER_STAGGER },
    table.square('square'),
    ...composeShuffle(table, history),
    table.square('square-up'),
    { name: 'deal', ms: beatMs(count, DEAL_STAGGER, 0.5), isFaceDown: false, stagger: DEAL_STAGGER },
  ]
}
