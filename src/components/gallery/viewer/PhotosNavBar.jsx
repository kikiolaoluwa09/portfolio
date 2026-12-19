import { motion, useReducedMotion } from 'framer-motion'
import { IoChevronBack, IoEllipsisHorizontal } from 'react-icons/io5'
import { cn } from '../../../lib/cn'
import { ControlButton, GlassControls } from './GlassControl'
import { controlIconClass, springIconClass } from './viewerStyles'

// The photo number pops when it changes.
const COUNT_POP = { type: 'spring', stiffness: 500, damping: 18 }

/**
 * Photos-style navigation under the status bar: round Back and More buttons either side of a pill
 * with the album and photo number.
 *
 * @param {{ index: number, count: number, isMoreOpen: boolean, onToggleMore: () => void,
 *   onClose: () => void, closeButtonRef: import('react').Ref<HTMLButtonElement> }} props
 */
export default function PhotosNavBar({ index, count, isMoreOpen, onToggleMore, onClose, closeButtonRef }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="absolute inset-x-0 top-16 flex items-center justify-between px-4">
      <GlassControls>
        <ControlButton ref={closeButtonRef} label="Close photo" onClick={onClose}>
          <IoChevronBack
            aria-hidden="true"
            className={cn('-ml-0.5', controlIconClass, springIconClass, 'group-hover/button:-translate-x-0.5')}
          />
        </ControlButton>
      </GlassControls>

      <GlassControls className="h-12 w-46 justify-center">
        <div className="relative text-center">
          <p className="text-sm leading-tight font-semibold">Snapshots</p>
          <p className="text-xs leading-tight text-gray-700 tabular-nums dark:text-gray-200">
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
      </GlassControls>

      <GlassControls>
        <ControlButton
          label="More options"
          onClick={onToggleMore}
          aria-haspopup="menu"
          aria-expanded={isMoreOpen}
          aria-controls={isMoreOpen ? 'photo-more-menu' : undefined}
        >
          <IoEllipsisHorizontal
            aria-hidden="true"
            className={cn(controlIconClass, springIconClass, 'group-hover/button:scale-115')}
          />
        </ControlButton>
      </GlassControls>
    </div>
  )
}
