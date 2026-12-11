import { motion, useReducedMotion } from 'framer-motion'

const SPARK_COUNT = 3

// Receives the LoadingScreen's "visible" / "exit" variant labels by propagation.
const launchVariants = {
  visible: { y: 0, rotate: 0 },
  // Turn nose-up, then blast off the top of the screen.
  exit: () => ({
    rotate: [0, -90, -90],
    y: [0, 0, -window.innerHeight * 0.75],
    transition: { duration: 0.95, times: [0, 0.3, 1], ease: ['easeOut', 'easeIn'] },
  }),
}

const fadeVariants = {
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

/** Rocket pointing right, with a flickering flame and exhaust sparks. Dark-mode loader vehicle. */
export function Rocket() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div variants={shouldReduceMotion ? fadeVariants : launchVariants} className="relative">
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [-1.5, 1.5] }}
        transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        className="relative"
      >
        {!shouldReduceMotion &&
          Array.from({ length: SPARK_COUNT }, (_, index) => (
            <motion.span
              key={index}
              className="absolute top-1/2 left-1 h-1 w-1 -translate-y-1/2 rounded-full bg-amber-200"
              animate={{ x: [0, -26], y: [0, (index - 1) * 4], opacity: [0.9, 0], scale: [1, 0.3] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: index * 0.23, ease: 'easeOut' }}
            />
          ))}

        {/* Flame: anchored to the nozzle, flickers from its right edge */}
        <motion.span
          className="absolute top-1/2 left-[13px] h-3 w-5 origin-right -translate-x-full -translate-y-1/2 rounded-l-full bg-linear-to-l from-amber-200 via-orange-400 to-rose-500/0"
          animate={shouldReduceMotion ? undefined : { scaleX: [1, 0.7, 1.15, 0.85, 1], opacity: [1, 0.85, 1] }}
          transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
        />

        <svg
          viewBox="0 0 64 32"
          aria-hidden="true"
          className="relative h-8 w-16 drop-shadow-[0_0_10px_rgba(251,191,36,0.35)]"
        >
          <path d="M18 10 L12 3 H21 L29 10 Z" className="fill-rose-500" />
          <path d="M18 22 L12 29 H21 L29 22 Z" className="fill-rose-500" />
          <rect x="11" y="12" width="4" height="8" rx="1" className="fill-slate-400" />
          <path d="M14 10 H42 C51 10 58 13 62 16 C58 19 51 22 42 22 H14 Z" className="fill-slate-100" />
          <path d="M48 10.6 C54 11.8 59 14 62 16 C59 18 54 20.2 48 21.4 Z" className="fill-rose-500" />
          <circle cx="36" cy="16" r="3.6" strokeWidth="1.5" className="fill-sky-400 stroke-slate-300" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

/** Ringed planet marking the end of the track. */
export function Planet() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="h-9 w-9">
      <circle cx="20" cy="20" r="10" className="fill-indigo-400" />
      <circle cx="16" cy="16" r="3" className="fill-indigo-200/50" />
      <circle cx="24" cy="24" r="1.8" className="fill-indigo-600/40" />
      <ellipse
        cx="20"
        cy="20"
        rx="18"
        ry="5"
        transform="rotate(-20 20 20)"
        strokeWidth="1.5"
        className="fill-none stroke-amber-200/80"
      />
    </svg>
  )
}
