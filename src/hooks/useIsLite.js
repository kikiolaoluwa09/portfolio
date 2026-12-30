import { useSyncExternalStore } from 'react'
import { getIsLite, subscribeToQuality } from '../lib/quality'

/** True on devices that should get the lighter effects (see `lib/quality.js`). */
export const useIsLite = () => useSyncExternalStore(subscribeToQuality, getIsLite)
