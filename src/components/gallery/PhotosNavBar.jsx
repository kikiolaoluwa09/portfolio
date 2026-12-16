import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, MoreHorizontal } from 'lucide-react'
import { cn } from '../../lib/cn'
import LiquidGlass from '../glass/LiquidGlass'
import Button from '../ui/Button'
import { screenGlassStyle, springIconClass } from './previewControls'

// The photo number pops when it changes.
const COUNT_POP = { type: 'spring', stiffness: 500, damping: 18 }

/**
 * Photos-style navigation with circular back/more controls and a centered album/count pill.
 *
 * @param {{ index: number, count: number, isMoreOpen: boolean, onToggleMore: () => void,
 *   onClose: () => void,
 *   closeButtonRef: import('react').Ref<HTMLButtonElement> }} props
 */
export default function PhotosNavBar({
  index,
  count,
  isMoreOpen,
  onToggleMore,
  onClose,
  closeButtonRef,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative z-10 flex h-14 shrink-0 items-center justify-between px-3">
      <LiquidGlass radius="pill" rim={false} style={screenGlassStyle} className="shrink-0 rounded-full">
        <Button
          ref={closeButtonRef}
          variant="icon"
          size="icon"
          onClick={onClose}
          aria-label="Close preview"
          className="h-10 w-10 max-[359px]:h-7 max-[359px]:w-7 text-gray-900 dark:text-white"
        >
          <ChevronLeft
            aria-hidden="true"
            size={21}
            className={cn(springIconClass, 'group-hover/button:-translate-x-0.5')}
          />
        </Button>
      </LiquidGlass>

      <LiquidGlass
        radius="pill"
        rim={false}
        style={screenGlassStyle}
        className="absolute left-1/2 w-[min(11rem,calc(100%-7rem))] -translate-x-1/2 px-4 py-1 text-center max-[359px]:w-[calc(100%-5rem)] max-[359px]:px-2"
      >
        <div className="relative z-10 min-w-0 leading-tight">
          <p className="truncate text-[13px] font-semibold max-[359px]:text-[11px]">Snapshots</p>
          <p className="text-[10px] tabular-nums text-gray-600 dark:text-gray-300">
            <motion.span
              key={index}
              className="inline-block"
              initial={shouldReduceMotion ? false : { scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={shouldReduceMotion ? { duration: 0 } : COUNT_POP}
            >
              {index + 1}
            </motion.span>{' '}
            of {count}
          </p>
        </div>
      </LiquidGlass>

      <LiquidGlass radius="pill" rim={false} style={screenGlassStyle} className="shrink-0 rounded-full">
        <Button
          variant="icon"
          size="icon"
          onClick={onToggleMore}
          aria-label={isMoreOpen ? 'Hide photo options' : 'Show photo options'}
          aria-expanded={isMoreOpen}
          aria-controls="photo-more-menu"
          className="h-10 w-10 max-[359px]:h-7 max-[359px]:w-7 text-gray-900 dark:text-white"
        >
          <MoreHorizontal aria-hidden="true" size={21} className={springIconClass} />
        </Button>
      </LiquidGlass>
    </div>
  )
}
