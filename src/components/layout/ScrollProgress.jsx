import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

// The line trails the scroll slightly, like liquid catching up, but never overshoots.
const PROGRESS_SPRING = { stiffness: 220, damping: 32, restDelta: 0.001 }

/**
 * Hairline along the bottom of the navbar that fills with page scroll progress. It only scales
 * on X (transform), so it costs nothing per frame. Reduced motion follows the scroll directly.
 */
export default function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, PROGRESS_SPRING)

  return (
    <motion.span
      aria-hidden="true"
      style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      className="pointer-events-none absolute inset-x-6 bottom-1 z-10 h-0.5 origin-left rounded-full bg-gray-900/25 dark:bg-white/30"
    />
  )
}
