import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { memo } from 'react'
import { cn } from '../../lib/cn'
import AstronautArt from '../cursor/AstronautArt'
import PaperDesk from '../layout/PaperDesk'
import PaperPlane from '../ui/PaperPlane'
import ExhaustClouds from './ExhaustClouds'
import LaunchTower from './LaunchTower'
import NightSky from './NightSky'
import ShuttleArt from './ShuttleArt'

const FLAMES = ['left-[21%] h-[26%] w-[15%]', 'left-[40%] h-[34%] w-[20%]', 'left-[64%] h-[26%] w-[15%]']

// Receive the LoadingScreen's "visible" / "exit" variant labels by propagation.
const liftOffVariants = {
  visible: { y: 0 },
  exit: { y: '-130vh', transition: { duration: 0.95, ease: [0.6, 0, 0.85, 0.35] } },
}
const thrustVariants = {
  visible: { scaleY: 1 },
  exit: { scaleY: 2.2, transition: { duration: 0.25 } },
}

/**
 * The launch behind the loading words. The engines light and the smoke builds with progress;
 * when everything is ready the tower's walkways swing away, the shuttle rumbles and the astronaut
 * waves; pressing Continue launches it. Smoke and shuttle only use transforms and opacity.
 * Memoised, because the screen around it re-renders for every percent.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, isComplete: boolean }} props
 */
function LaunchScene({ progress, isComplete }) {
  const shouldReduceMotion = useReducedMotion()
  const ignition = useTransform(progress, [0.55, 1], [0, 1])

  return (
    // Fades in over the boot loader's plain background, so the hand-over has no jump.
    // CSS rather than `animate`, which would cut the variant labels off from the shuttle below.
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 transition-opacity duration-600 motion-reduce:transition-none starting:opacity-0"
    >
      <PaperDesk />
      <NightSky />
      <PaperPlane className="top-[26%] w-36 sm:w-52" />

      <div className="absolute top-[40%] left-[12%] motion-safe:animate-space-drift sm:top-[34%] sm:left-[34%]">
        <div className="origin-top-left scale-150 sm:scale-[2.4]">
          <AstronautArt isHovering={isComplete} isPressed={false} />
        </div>
      </div>

      {/* Pad: everything inside is sized from its height. */}
      <div className="absolute right-[4%] bottom-[25svh] aspect-160/290 h-[42svh] sm:right-[12%] xl:bottom-[22svh] xl:h-[56svh]">
        <div className="absolute inset-y-0 right-[78%] aspect-90/290">
          <LaunchTower isClear={isComplete} />
        </div>
        <motion.div variants={shouldReduceMotion ? undefined : liftOffVariants} className="absolute inset-0">
          <div className={cn('absolute inset-0', isComplete && 'motion-safe:animate-rumble')}>
            <motion.div
              variants={shouldReduceMotion ? undefined : thrustVariants}
              className="absolute inset-x-0 top-[90%] h-full origin-top"
            >
              <motion.div style={{ scaleY: ignition, opacity: ignition }} className="absolute inset-0 origin-top">
                {FLAMES.map((place) => (
                  <span
                    key={place}
                    className={`absolute top-0 origin-top rounded-b-full bg-linear-to-b from-[#fff7d6] via-[#ffb443] to-[#ff5f1f]/0 motion-safe:animate-flame ${place}`}
                  />
                ))}
              </motion.div>
            </motion.div>
            <ShuttleArt />
          </div>
        </motion.div>
        <div className="absolute inset-x-[-45%] top-[92%] aspect-5/3">
          <ExhaustClouds progress={progress} />
        </div>
      </div>
    </div>
  )
}

export default memo(LaunchScene)
