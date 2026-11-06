import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

const TechStackMarquee = ({ items, darkMode = true }) => {
  const [isPaused, setIsPaused] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const repeatedItems = [...items, ...items]

  return (
    <div
      className="relative w-full overflow-hidden py-3 sm:py-4"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-label="Technology stack"
    >
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r sm:w-16 ${
          darkMode ? 'from-[#18181B] to-transparent' : 'from-white to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l sm:w-16 ${
          darkMode ? 'from-[#18181B] to-transparent' : 'from-white to-transparent'
        }`}
      />

      <motion.div
        className="tech-marquee-track flex w-max gap-2 px-8 sm:gap-3 sm:px-16"
        style={{
          animationPlayState: isPaused || shouldReduceMotion ? 'paused' : 'running',
        }}
        aria-live="off"
      >
        {repeatedItems.map(({ label, Icon }, index) => (
          <motion.div
            key={`${label}-${index}`}
            whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.7 }}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 backdrop-blur-sm transition-colors duration-300 sm:gap-2 sm:px-3 sm:py-2 ${
              darkMode
                ? 'bg-gray-900/40 border-gray-800/50 text-gray-100 hover:border-gray-600 hover:bg-gray-800/70 hover:text-white'
                : 'bg-white/50 border-gray-200/60 text-gray-700 hover:border-gray-300 hover:bg-white hover:text-gray-900'
            }`}
          >
            <Icon className="text-[18px]" aria-hidden="true" />
            <span className="text-xs font-medium sm:text-sm">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default TechStackMarquee
