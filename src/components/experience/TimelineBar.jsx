import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'

// Trails the scroll slightly, like liquid catching up, but never overshoots (as ScrollProgress).
const FILL_SPRING = { stiffness: 220, damping: 32, restDelta: 0.001 }
// The fill's tip stays about two thirds of the way down the screen.
const SCROLL_RANGE = ['start 65%', 'end 65%']

/**
 * Vertical line beside the roles. It fills as the visitor scrolls past them. It measures itself
 * rather than taking the list's ref: a parent's ref isn't attached yet when `useScroll` starts.
 */
export default function TimelineBar() {
  const barRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: barRef, offset: SCROLL_RANGE })
  const smoothProgress = useSpring(scrollYProgress, FILL_SPRING)

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="absolute top-6 bottom-6 left-2 w-0.5 -translate-x-1/2 rounded-full bg-linear-to-b from-line via-line to-transparent sm:top-7 sm:bottom-7 sm:left-3 dark:from-gray-700 dark:via-gray-700"
    >
      <motion.div
        style={{ scaleY: shouldReduceMotion ? scrollYProgress : smoothProgress }}
        className="size-full origin-top rounded-full bg-linear-to-b from-accent via-accent/70 to-transparent dark:from-gray-400 dark:via-gray-500"
      />
    </div>
  )
}
