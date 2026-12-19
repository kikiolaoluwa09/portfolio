import { motion, useReducedMotion } from 'framer-motion'

// Draws once, like a ripple running across water, after the title has landed.
const DRAW = { duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
const WAVE_PATH = 'M2 6 C 10 1, 18 1, 26 6 S 42 11, 50 6 S 66 1, 74 6 S 90 11, 98 6'

/** Small hand-drawn wave under a section title that draws itself in when scrolled into view. */
export default function TitleWave() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 12"
      fill="none"
      className="mx-auto mb-4 block h-3 w-20 text-accent/45 dark:text-gray-600"
    >
      <motion.path
        d={WAVE_PATH}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={shouldReduceMotion ? { duration: 0 } : DRAW}
      />
    </svg>
  )
}
