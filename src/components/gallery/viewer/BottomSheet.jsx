import { motion, useReducedMotion } from 'framer-motion'
import { usePanelFocus } from './usePanelFocus'
import { SHEET_EXIT, SHEET_SPRING } from './viewerStyles'

// Pulled down this far, or flicked this fast, the sheet closes.
const DISMISS_PX = 70
const DISMISS_VELOCITY = 450

/**
 * iOS sheet that rises from the bottom of the phone's screen over a dimmed photo. It closes by
 * pulling it down or pressing outside it. Render inside `AnimatePresence`.
 *
 * @param {{ role?: string, label: string, onClose: () => void,
 *   children: import('react').ReactNode }} props Include a button in `children`: it gets focus
 */
export default function BottomSheet({ role = 'group', label, onClose, children }) {
  const shouldReduceMotion = useReducedMotion()
  const sheetRef = usePanelFocus()
  const exitTransition = shouldReduceMotion ? { duration: 0 } : SHEET_EXIT

  const handleDragEnd = (_event, { offset, velocity }) => {
    if (offset.y > DISMISS_PX || velocity.y > DISMISS_VELOCITY) onClose()
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: exitTransition }}
        className="absolute inset-0 z-30 bg-black/30"
      />
      <motion.div
        ref={sheetRef}
        role={role}
        aria-label={label}
        initial={shouldReduceMotion ? false : { y: '105%' }}
        animate={{ y: '0%' }}
        exit={{ y: '105%', transition: exitTransition }}
        transition={shouldReduceMotion ? { duration: 0 } : SHEET_SPRING}
        drag={shouldReduceMotion ? false : 'y'}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.8 }}
        onDragEnd={handleDragEnd}
        className="absolute inset-x-2 bottom-2 z-40 touch-none rounded-t-[calc(var(--spacing)*8)] rounded-b-[calc(var(--spacing)*13.5)] bg-zinc-100 px-5 pt-2 pb-8 text-gray-900 shadow-2xl dark:bg-zinc-900 dark:text-white"
      >
        <span aria-hidden="true" className="mx-auto mb-3 block h-1.25 w-9 rounded-full bg-gray-900/25 dark:bg-white/30" />
        {children}
      </motion.div>
    </>
  )
}
