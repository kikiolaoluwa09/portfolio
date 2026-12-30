import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Traveller from '../ui/Traveller'

// Trails the scroll slightly, like liquid catching up, but never overshoots (as ScrollProgress).
const FILL_SPRING = { stiffness: 220, damping: 32, restDelta: 0.001 }
// The fill's tip stays about two thirds of the way down the screen.
const SCROLL_RANGE = ['start 65%', 'end 65%']

/**
 * Vertical line between the companies and the roles. It fills as the visitor scrolls past them, led
 * by a paper plane (light) or a star (dark), as the navbar's line is. It measures itself
 * rather than taking the list's ref: a parent's ref isn't attached yet when `useScroll` starts.
 */
export default function TimelineBar() {
  const barRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: barRef, offset: SCROLL_RANGE })
  const smoothProgress = useSpring(scrollYProgress, FILL_SPRING)
  const progress = shouldReduceMotion ? scrollYProgress : smoothProgress
  // Percent of the line's own height, so the traveller moves by transform alone.
  const travel = useTransform(progress, (value) => `${value * 100}%`)

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="absolute top-3 bottom-0 left-2.5 w-0.5 -translate-x-1/2 rounded-full bg-line md:left-[19rem] dark:bg-gray-700"
    >
      <motion.div
        style={{ scaleY: progress }}
        className="size-full origin-top rounded-full bg-accent dark:bg-gray-300"
      />
      <motion.div style={{ y: travel }} className="absolute inset-0">
        <Traveller className="top-0 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rotate-90" />
      </motion.div>
    </div>
  )
}
