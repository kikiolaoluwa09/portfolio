import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { playCue, playShuffle } from '../../lib/sound'
import { shuffleItems } from './fan'
import { createHistory, shuffleSteps } from './shuffles'

/**
 * Performs a casino shuffle, newly composed each time (`shuffles/rules.js`), beat by beat. The
 * items really change order on the last beat, as the squared, face-down deck starts being dealt.
 * Calling `shuffle` again while one runs skips to that deal and never starts a second. Reduced
 * motion swaps the order straight away.
 *
 * @template T
 * @param {T[]} items
 * @param {(items: T[]) => void} onReorder must be stable
 * @param {import('./fan').DeckTier} tier
 */
export function useDeckShuffle(items, onReorder, tier) {
  const shouldReduceMotion = useReducedMotion()
  const [history] = useState(createHistory)
  const [run, setRun] = useState(null) // { steps, at, shuffled } | null

  useEffect(() => {
    if (!run) return undefined
    const { sound } = run.steps[run.at]
    if (sound) playShuffle(sound.name, sound.seconds)
    const timer = setTimeout(() => {
      const next = run.at + 1
      if (next === run.steps.length - 1) onReorder(run.shuffled)
      setRun(next < run.steps.length ? { ...run, at: next } : null)
    }, run.steps[run.at].ms)
    return () => clearTimeout(timer)
  }, [run, onReorder])

  function shuffle() {
    if (run) {
      const last = run.steps.length - 1
      if (run.at === last) return
      onReorder(run.shuffled)
      setRun({ ...run, at: last })
      return
    }
    const shuffled = shuffleItems(items)
    if (shouldReduceMotion) {
      playCue('drop')
      onReorder(shuffled)
      return
    }
    setRun({ steps: shuffleSteps(history, items.length, tier), at: 0, shuffled })
  }

  return { step: run ? run.steps[run.at] : null, shuffle }
}
