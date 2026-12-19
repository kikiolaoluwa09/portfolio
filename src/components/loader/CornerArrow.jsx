import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

// Receives the LoadingScreen's "visible" / "exit" variant labels by propagation.
const flyVariants = {
  visible: { x: 0, y: 0 },
  exit: { x: 160, y: -160, transition: { duration: 0.35, ease: [0.5, 0, 0.9, 0.4] } },
}

/**
 * Thin orange arrow in the corner. It draws itself with progress, beckons once the site is
 * ready, and shoots off in the direction it points when the visitor continues.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, isComplete: boolean }} props
 */
export default function CornerArrow({ progress, isComplete }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div variants={shouldReduceMotion ? undefined : flyVariants} className="text-signal">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        aria-hidden="true"
        className={cn('size-10 sm:size-14 lg:size-16', isComplete && 'motion-safe:animate-arrow-beckon')}
      >
        <path d="M4 44 L44 4 M8 4 H44 V40" className="opacity-20" />
        <motion.path d="M4 44 L44 4" style={{ pathLength: progress }} />
        <motion.path d="M8 4 H44 V40" style={{ pathLength: progress }} />
      </svg>
    </motion.div>
  )
}
