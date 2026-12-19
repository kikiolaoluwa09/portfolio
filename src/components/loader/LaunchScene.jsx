import { memo } from 'react'
import PaperDesk from '../layout/PaperDesk'
import PaperPlane from '../ui/PaperPlane'
import RunwayScene from './RunwayScene'
import ShuttleScene from './ShuttleScene'

/**
 * The launch behind the loading words: a space shuttle in dark mode, a plane leaving its runway in
 * light mode. Both follow loading progress and take off on Continue. The other theme's scene is
 * `display: none`. Memoised, because the screen around it re-renders for every percent.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, isComplete: boolean }} props
 */
function LaunchScene({ progress, isComplete }) {
  return (
    // Fades in over the boot loader's plain background, so the hand-over has no jump.
    // CSS rather than `animate`, which would cut the variant labels off from the scenes below.
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 transition-opacity duration-600 motion-reduce:transition-none starting:opacity-0"
    >
      <PaperDesk />
      <PaperPlane className="top-[26%] w-36 sm:w-52" />
      <RunwayScene progress={progress} isComplete={isComplete} />
      <ShuttleScene progress={progress} isComplete={isComplete} />
    </div>
  )
}

export default memo(LaunchScene)
