import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { shuffleItems } from './fan'

const GATHER_MS = 280
const DEAL_MS_PER_CARD = 35
const DEAL_SETTLE_MS = 400

/**
 * Shuffles in two beats: the cards gather into a pile, which hides them changing places, then
 * are dealt back out in their new order. Reduced motion swaps the order straight away.
 *
 * @template T
 * @param {T[]} items
 * @param {(items: T[]) => void} onReorder
 * @returns {{ phase: 'gather' | 'deal' | null, shuffle: () => void }}
 */
export function useDeckShuffle(items, onReorder) {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState(null)
  const timerRef = useRef(undefined)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function shuffle() {
    if (phase) return
    const shuffled = shuffleItems(items)
    if (shouldReduceMotion) {
      onReorder(shuffled)
      return
    }
    setPhase('gather')
    timerRef.current = setTimeout(() => {
      onReorder(shuffled)
      setPhase('deal')
      timerRef.current = setTimeout(() => setPhase(null), items.length * DEAL_MS_PER_CARD + DEAL_SETTLE_MS)
    }, GATHER_MS)
  }

  return { phase, shuffle }
}
