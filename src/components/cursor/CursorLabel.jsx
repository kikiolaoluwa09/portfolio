import { AnimatePresence, motion } from 'framer-motion'

const POP = { type: 'spring', stiffness: 480, damping: 22 }
const HIDDEN = { opacity: 0, scale: 0.5 }
const SHOWN = { opacity: 1, scale: 1 }
const LEAVE = { ...HIDDEN, transition: { duration: 0.12 } }

/**
 * A small tag beside the cursor saying what a press does here ("Open", "Drag").
 *
 * @param {{ label: string | null, offset: [number, number], shouldReduceMotion: boolean }} props
 *   `offset` is px from the pointer
 */
export default function CursorLabel({ label, offset, shouldReduceMotion }) {
  return (
    <AnimatePresence>
      {label && (
        <motion.span
          key={label}
          initial={shouldReduceMotion ? false : HIDDEN}
          animate={SHOWN}
          exit={shouldReduceMotion ? { opacity: 0 } : LEAVE}
          transition={shouldReduceMotion ? { duration: 0 } : POP}
          style={{ left: offset[0], top: offset[1] }}
          className="absolute origin-top-left rounded-full bg-ink px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white dark:bg-white dark:text-ink"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  )
}
