import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../../../lib/cn'

const SWIPE_OFFSET_PX = 60
const SWIPE_VELOCITY = 400
// A tap waits this long in case it is the first half of a double tap.
const DOUBLE_TAP_MS = 260

// Near critically damped: the photo glides into place without wobbling, like Photos.
const OPEN_SPRING = { type: 'spring', stiffness: 300, damping: 30, mass: 0.9 }
const SLIDE_TRANSITION = {
  x: { type: 'spring', stiffness: 320, damping: 34 },
  scale: { type: 'spring', stiffness: 320, damping: 30 },
  opacity: { duration: 0.18 },
}
// Holding a photo to drag it presses it down slightly.
const DRAG_PRESS = { scale: 0.98 }
// Double-click "like": a heart pops up over the photo, overshoots, then floats away.
const BURST = {
  initial: { opacity: 0, scale: 0.3 },
  animate: { opacity: [0, 1, 1, 0], scale: [0.3, 1.2, 1, 1.1], y: [0, 0, 0, -24] },
  transition: { duration: 0.9, times: [0, 0.25, 0.6, 1], ease: 'easeOut' },
}

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction * 60, scale: direction ? 0.97 : 0.94 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (direction) => ({ opacity: 0, x: direction * -60, scale: 0.97 }),
}

/**
 * The whole screen behind the Photos controls. `object-contain` keeps the original image ratio and
 * shows the complete image. Swipe to browse, tap for the photo alone on black, double-tap to like.
 *
 * @param {{ image: { src: string, alt: string }, direction: number, canBrowse: boolean, filter: string,
 *   isImmersive: boolean, onNavigate: (step: -1 | 1) => void, onTap: () => void, onLike: () => void }} props
 */
export default function PhotoStage({ image, direction, canBrowse, filter, isImmersive, onNavigate, onTap, onLike }) {
  const shouldReduceMotion = useReducedMotion()
  const [burstId, setBurstId] = useState(0)
  const tapTimerRef = useRef(undefined)
  const hasDraggedRef = useRef(false)

  useEffect(() => () => clearTimeout(tapTimerRef.current), [])

  const handleClick = () => {
    clearTimeout(tapTimerRef.current)
    // Letting go of a swipe also sends a click.
    if (!hasDraggedRef.current) tapTimerRef.current = setTimeout(onTap, DOUBLE_TAP_MS)
  }

  const handleDragEnd = (_event, { offset, velocity }) => {
    if (offset.x < -SWIPE_OFFSET_PX || velocity.x < -SWIPE_VELOCITY) onNavigate(1)
    else if (offset.x > SWIPE_OFFSET_PX || velocity.x > SWIPE_VELOCITY) onNavigate(-1)
  }

  const handleDoubleClick = () => {
    clearTimeout(tapTimerRef.current)
    if (hasDraggedRef.current) return
    onLike()
    if (!shouldReduceMotion) setBurstId((id) => id + 1)
  }

  return (
    <div
      onPointerDown={() => {
        hasDraggedRef.current = false
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      className={cn(
        'absolute inset-0 z-0 flex touch-manipulation items-center justify-center overflow-hidden transition-colors duration-300 motion-reduce:transition-none dark:bg-black',
        isImmersive ? 'bg-black' : 'bg-white',
      )}
    >
      {/* initial stays on, so the first photo zooms in on open (direction 0) and later ones slide. */}
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.img
          key={image.src}
          src={image.src}
          alt={image.alt}
          custom={direction}
          variants={slideVariants}
          initial={shouldReduceMotion ? false : 'enter'}
          animate="center"
          exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
          transition={shouldReduceMotion ? { duration: 0 } : direction ? SLIDE_TRANSITION : OPEN_SPRING}
          drag={canBrowse && !shouldReduceMotion ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          whileDrag={shouldReduceMotion ? undefined : DRAG_PRESS}
          onDragStart={() => {
            hasDraggedRef.current = true
          }}
          onDragEnd={handleDragEnd}
          draggable={false}
          style={{ filter }}
          className={cn(
            'h-auto w-auto max-h-full max-w-full touch-pan-y select-none object-contain',
            canBrowse && 'cursor-grab active:cursor-grabbing',
          )}
        />
      </AnimatePresence>

      <AnimatePresence>
        {burstId > 0 && (
          <motion.span
            key={burstId}
            aria-hidden="true"
            {...BURST}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setBurstId(0)}
            className="pointer-events-none absolute text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
          >
            <Heart size={84} fill="currentColor" strokeWidth={0} />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
