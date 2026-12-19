import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'

const WAIT_MS = 500
const HOLD_MS = 900

/**
 * On touch, where nothing hovers, the deck shows once that its cards can be picked up: true for a
 * moment after `isReady`, while the middle card should lift. Touching the deck ends it.
 *
 * @param {boolean} isReady
 * @returns {{ isNudging: boolean, endNudge: () => void }}
 */
export function useDeckNudge(isReady) {
  const shouldReduceMotion = useReducedMotion()
  const isFinePointer = useFinePointer()
  const [phase, setPhase] = useState('waiting') // 'waiting' | 'lifted' | 'done'
  const canPlay = isReady && !isFinePointer && !shouldReduceMotion

  useEffect(() => {
    if (!canPlay || phase === 'done') return undefined
    const isWaiting = phase === 'waiting'
    const timer = setTimeout(() => setPhase(isWaiting ? 'lifted' : 'done'), isWaiting ? WAIT_MS : HOLD_MS)
    return () => clearTimeout(timer)
  }, [canPlay, phase])

  return { isNudging: canPlay && phase === 'lifted', endNudge: () => setPhase('done') }
}
