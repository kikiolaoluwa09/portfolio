import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

const GLIDE = { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }

/**
 * Glowing outline in the gap where a dragged card would land. It glides from slot to slot, and
 * fades while the card is clear of the deck.
 *
 * @param {{ pose: object, zIndex: number, isActive: boolean }} props
 */
export default function DropSlot({ pose, zIndex, isActive }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.li
      aria-hidden="true"
      style={{ zIndex }}
      initial={false}
      animate={pose}
      transition={shouldReduceMotion ? { duration: 0 } : GLIDE}
      className={cn(
        'pointer-events-none absolute h-44 w-30 origin-bottom rounded-2xl border-2 border-dashed border-accent bg-accent/15 shadow-[0_0_24px_4px] shadow-accent/40 transition-opacity duration-150 motion-reduce:transition-none sm:h-64 sm:w-44 md:h-72 md:w-48 dark:border-sky-300 dark:bg-sky-400/15 dark:shadow-sky-400/40',
        isActive ? 'opacity-100' : 'opacity-0',
      )}
    />
  )
}
