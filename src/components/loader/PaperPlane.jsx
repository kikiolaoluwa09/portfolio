import { motion, useReducedMotion } from 'framer-motion'
import { Cloud } from 'lucide-react'

const PUFF_COUNT = 3

// Receives the LoadingScreen's "visible" / "exit" variant labels by propagation.
const flyAwayVariants = {
  visible: { x: 0, y: 0, rotate: 0 },
  // Swoop up, then glide off toward the top-right corner.
  exit: () => ({
    x: [0, 30, window.innerWidth * 0.4],
    y: [0, -50, -window.innerHeight * 0.6],
    rotate: [0, -30, -20],
    transition: { duration: 0.95, times: [0, 0.35, 1], ease: 'easeIn' },
  }),
}

const fadeVariants = {
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

/** Paper plane pointing right, gently bobbing on the breeze. Light-mode loader vehicle. */
export function PaperPlane() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div variants={shouldReduceMotion ? fadeVariants : flyAwayVariants} className="relative">
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [-2, 2], rotate: [-3, 2] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        className="relative"
      >
        {!shouldReduceMotion &&
          Array.from({ length: PUFF_COUNT }, (_, index) => (
            <motion.span
              key={index}
              className="absolute top-1/2 left-0 h-1.5 w-1.5 rounded-full border border-gray-400"
              animate={{ x: [0, -22], y: [0, 3], opacity: [0.8, 0], scale: [0.6, 1.2] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: index * 0.37, ease: 'easeOut' }}
            />
          ))}

        <svg
          viewBox="0 0 48 32"
          aria-hidden="true"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="relative h-8 w-12 drop-shadow-[0_4px_6px_rgba(17,24,39,0.12)]"
        >
          <path d="M2 15 L46 5 L17 21 Z" className="fill-white stroke-gray-800" />
          <path d="M17 21 L46 5 L25 29 Z" className="fill-gray-100 stroke-gray-800" />
          <path d="M17 21 L20 27" className="fill-none stroke-gray-800" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

/** Hand-drawn cloud marking the end of the track. */
export function Destination() {
  return <Cloud aria-hidden="true" strokeWidth={1.5} className="h-8 w-8 fill-white text-gray-400" />
}
