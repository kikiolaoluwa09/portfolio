import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import LiquidGlass from '../glass/LiquidGlass'

const GLASS_FADE = { duration: 0.2, ease: 'easeOut' }

/**
 * Subtle glass lens over the lifted deck card only, so a single refraction filter runs while
 * the deck fans out.
 *
 * @param {{ isLifted: boolean }} props
 */
export default function LiftLens({ isLifted }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {isLifted && (
        <LiquidGlass
          as={motion.span}
          aria-hidden="true"
          radius={14}
          strength="subtle"
          aberration={false}
          interactive={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : GLASS_FADE}
          className="pointer-events-none absolute inset-0"
        />
      )}
    </AnimatePresence>
  )
}
