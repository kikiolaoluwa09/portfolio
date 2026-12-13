import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'
import Button from '../ui/Button'
import PhoneFrame from './PhoneFrame'

const SWIPE_OFFSET_PX = 60
const SWIPE_VELOCITY = 400

const DIALOG_SPRING = { type: 'spring', stiffness: 320, damping: 28, mass: 0.8 }
const SLIDE_TRANSITION = {
  x: { type: 'spring', stiffness: 380, damping: 34 },
  opacity: { duration: 0.18 },
}

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction * -48 }),
}

const controlClass = 'h-10 w-10 bg-black/20 text-white hover:bg-black/35'

/** Keeps Tab / Shift+Tab cycling inside `container`. */
function trapFocus(event, container) {
  const focusable = container?.querySelectorAll('button:not([disabled])')
  if (!focusable?.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

/**
 * Modal photo viewer inside a phone frame.
 * Close: Esc, backdrop click, or the X button. Browse: arrow keys, buttons, or swipe.
 * Locks page scroll while open and returns focus to the opener on close.
 */
export default function GalleryPreview({ images, index, direction, onClose, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const image = images[index]
  const canBrowse = images.length > 1

  useEffect(() => {
    const opener = document.activeElement
    const root = document.documentElement
    const previousOverflow = root.style.overflow

    root.style.overflow = 'hidden'
    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      root.style.overflow = previousOverflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && canBrowse) onNavigate(-1)
      else if (event.key === 'ArrowRight' && canBrowse) onNavigate(1)
      else if (event.key === 'Tab') trapFocus(event, dialogRef.current)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [canBrowse, onClose, onNavigate])

  const handleDragEnd = (_event, { offset, velocity }) => {
    if (offset.x < -SWIPE_OFFSET_PX || velocity.x < -SWIPE_VELOCITY) onNavigate(1)
    else if (offset.x > SWIPE_OFFSET_PX || velocity.x > SWIPE_VELOCITY) onNavigate(-1)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
    >
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${image.alt}, photo ${index + 1} of ${images.length}`}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 16, transition: { duration: 0.16, ease: 'easeIn' } }
        }
        transition={shouldReduceMotion ? { duration: 0 } : DIALOG_SPRING}
        className="relative flex flex-col items-center gap-4"
      >
        <PhoneFrame>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={image.src}
              src={image.src}
              alt={image.alt}
              custom={direction}
              variants={slideVariants}
              initial={shouldReduceMotion ? false : 'enter'}
              animate="center"
              exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
              transition={shouldReduceMotion ? { duration: 0 } : SLIDE_TRANSITION}
              drag={canBrowse && !shouldReduceMotion ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={handleDragEnd}
              draggable={false}
              className={cn(
                'h-full w-full touch-pan-y select-none object-contain',
                canBrowse && 'cursor-grab active:cursor-grabbing',
              )}
            />
          </AnimatePresence>
        </PhoneFrame>

        <Button
          ref={closeButtonRef}
          variant="icon"
          size="icon"
          onClick={onClose}
          aria-label="Close preview"
          className={cn(controlClass, 'absolute -top-3 -right-3')}
        >
          <X aria-hidden="true" size={18} />
        </Button>

        {canBrowse && (
          <div className="flex items-center gap-4">
            <Button
              variant="icon"
              size="icon"
              onClick={() => onNavigate(-1)}
              aria-label="Previous photo"
              className={controlClass}
            >
              <ChevronLeft aria-hidden="true" size={18} />
            </Button>
            <p aria-live="polite" className="min-w-14 text-center text-sm tabular-nums text-white/80">
              {index + 1} / {images.length}
            </p>
            <Button
              variant="icon"
              size="icon"
              onClick={() => onNavigate(1)}
              aria-label="Next photo"
              className={controlClass}
            >
              <ChevronRight aria-hidden="true" size={18} />
            </Button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
