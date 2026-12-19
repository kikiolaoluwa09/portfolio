import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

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
        <svg viewBox="0 0 12 10" className="absolute top-1/2 -right-1.5 h-2.5 w-3 -translate-y-1/2 fill-accent dark:hidden">
          <path d="M12 5 L0 0 L3 5 L0 10 Z" />
        </svg>
        <svg viewBox="0 0 10 10" className="absolute top-1/2 -right-1.25 hidden size-2.5 -translate-y-1/2 fill-white dark:block">
          <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9 Z" />
        </svg>
      </motion.span>
    </span>
  )
}
