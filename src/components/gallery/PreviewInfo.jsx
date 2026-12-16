import { motion, useReducedMotion } from 'framer-motion'
import LiquidGlass from '../glass/LiquidGlass'
import { screenGlassStyle, SHEET_EXIT, SHEET_SPRING } from './previewControls'

const HIDDEN = { opacity: 0, y: 20, scale: 0.97 }
const SHOWN = { opacity: 1, y: 0, scale: 1 }

/**
 * Glass details sheet that rises over the bottom of the photo, toggled by the Info button.
 * Render it inside `AnimatePresence`.
 *
 * @param {{ image: { alt: string }, index: number, count: number }} props
 */
export default function PreviewInfo({ image, index, count }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : HIDDEN}
      animate={SHOWN}
      exit={shouldReduceMotion ? { opacity: 0 } : { ...HIDDEN, transition: SHEET_EXIT }}
      transition={shouldReduceMotion ? { duration: 0 } : SHEET_SPRING}
      style={{ transformOrigin: 'bottom center' }}
      className="pointer-events-none absolute inset-x-3 bottom-36 z-20"
    >
      <LiquidGlass
        radius={22}
        rim={false}
        style={screenGlassStyle}
        className="pointer-events-auto px-5 py-4"
      >
        <div className="relative z-10" aria-live="polite">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
            Photo {index + 1} of {count}
          </p>
          <p className="mt-1.5 text-sm leading-snug">{image.alt}</p>
        </div>
      </LiquidGlass>
    </motion.div>
  )
}
