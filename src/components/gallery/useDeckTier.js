import { useSyncExternalStore } from 'react'
import { DECK_TIERS } from './fan'

const queries = DECK_TIERS.flatMap(({ query }) => query ?? [])

const subscribe = (onChange) => {
  const media = queries.map((query) => window.matchMedia(query))
  media.forEach((entry) => entry.addEventListener('change', onChange))
  return () => media.forEach((entry) => entry.removeEventListener('change', onChange))
}

const getSnapshot = () =>
  DECK_TIERS.find(({ query }) => !query || window.matchMedia(query).matches)

/** The fan shape for the current screen (see `DECK_TIERS`); updates on resize and rotation. */
export function useDeckTier() {
  return useSyncExternalStore(subscribe, getSnapshot)
}
