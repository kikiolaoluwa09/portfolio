import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../../lib/cn'
import { CARD_GLASS_CLASS } from '../../glass/cardGlass'
import LiquidGlass from '../../glass/LiquidGlass'
import { usePanelFocus } from './usePanelFocus'
import { panelTintClass, SCREEN_GLASS, SHEET_EXIT, SHEET_SPRING } from './viewerStyles'

const SHEET_RADIUS_PX = 32

// Pulled down this far, or flicked this fast, the sheet closes.
const DISMISS_PX = 70
const DISMISS_VELOCITY = 450

/**
 * iOS glass sheet, as wide as the phone's screen, that rises from the bottom over a dimmed photo.
 * It closes by pulling it down or pressing outside it. Render inside `AnimatePresence`.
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
        // Runs past the bottom of the screen, so its lower edge never shows as it settles.
        className="absolute inset-x-0 -bottom-6 z-40 touch-none"
      >
        <LiquidGlass
          {...SCREEN_GLASS}
          radius={SHEET_RADIUS_PX}
          className={cn('px-5 pt-2 pb-16 text-gray-900 dark:text-white', CARD_GLASS_CLASS)}
        >
          <span aria-hidden="true" className={panelTintClass} />
          <div className="relative">
            <span
              aria-hidden="true"
              className="mx-auto mb-3 block h-1.25 w-9 rounded-full bg-gray-900/35 dark:bg-white/40"
            />
            {children}
          </div>
        </LiquidGlass>
      </motion.div>
    </>
  )
}
