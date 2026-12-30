import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import Traveller from '../ui/Traveller'

// The line trails the scroll slightly, like liquid catching up, but never overshoots.
const PROGRESS_SPRING = { stiffness: 220, damping: 32, restDelta: 0.001 }

/**
 * Hairline along the bottom of the navbar that fills with page scroll progress, led by a tiny paper
 * plane in light mode and a star in dark mode. Only transforms move, so it costs little per frame.
 * Reduced motion follows the scroll directly.
 */
export default function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, PROGRESS_SPRING)
  const progress = shouldReduceMotion ? scrollYProgress : smoothProgress
  // The leader sits at the right end of a full-width box, which slides in from the left.
  const leaderX = useTransform(progress, (value) => `${(value - 1) * 100}%`)

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-1 z-10 h-0.5">
      <motion.span
        style={{ scaleX: progress }}
        className="absolute inset-0 origin-left rounded-full bg-accent/70 dark:bg-white/45"
      />
      <motion.span style={{ x: leaderX }} className="absolute inset-0">
        <Traveller className="top-1/2 right-0 size-3 translate-x-1/2 -translate-y-1/2" />
      </motion.span>
    </span>
  )
}
