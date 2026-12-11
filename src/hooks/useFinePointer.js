import { useSyncExternalStore } from 'react'

// A real mouse/trackpad: excludes touch screens and pens without hover.
const QUERY = '(hover: hover) and (pointer: fine)'

const subscribe = (onChange) => {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(QUERY).matches

/** True while the primary input is a precise, hover-capable pointer. */
export function useFinePointer() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
