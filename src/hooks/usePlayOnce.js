import { useState } from 'react'

/**
 * Plays a CSS animation once per trigger: render the animation class while `isPlaying`, call
 * `play` to start it and pass `stop` to `onAnimationEnd` so it can be played again.
 */
export function usePlayOnce() {
  const [isPlaying, setIsPlaying] = useState(false)
  return { isPlaying, play: () => setIsPlaying(true), stop: () => setIsPlaying(false) }
}
