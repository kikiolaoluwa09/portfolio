import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { useLiquidHover } from '../../hooks/useLiquidHover'
import { useRipple } from '../../hooks/useRipple'
import { cn } from '../../lib/cn'
import { DRAG_LABEL } from '../cursor/cursorSpecs'
import DeckCardBack from './DeckCardBack'
import DeckCardFace from './DeckCardFace'
import { useCardTilt } from './useCardTilt'
import { useDeckDrag } from './useDeckDrag'

const POSE_SPRING = { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 }
// Turning a card over; the flip has its own layer between the fan pose and the face.
const FLIP = { duration: 0.34, ease: [0.45, 0, 0.3, 1] }
const INTRO_POSE = { x: 0, y: 12, rotate: 0, scale: 0.88, opacity: 1 }

/**
 * One photo in the deck. Each transform has its own layer: the <li> follows the finger along the
 * screen's axes, the button inside carries the fan (or shuffle) pose, the next layer turns the
 * card over, and the face tilts in 3D and wobbles like water.
 *
 * The photo is always painted and the back is only ever laid over it. Hiding either side with
 * `backface-visibility` let browsers drop a photo's pixels and deal out blank cards.
 *
 * Press and move drags, with a mouse or a finger. Mouse: hover lifts, click opens. Touch: a first
 * tap (or a hold) lifts and a second tap opens, because so little of each card shows on a phone.
 * The page scrolls from around the cards, not from on top of them. Keyboard: focus lifts, Enter
 * opens, Shift + left / right moves the card.
 */
export default function DeckCard({
  image,
  pose,
  zIndex,
  delay,
  transition = POSE_SPRING,
  isShuffling,
  isFaceDown,
  isLifted,
  isDragging,
  hasEnteredView,
  onPoseSettled,
  onLift,
  onDrop,
  onOpen,
  onMoveBy,
  drag: { onStart, onMove, onEnd },
}) {
  const shouldReduceMotion = useReducedMotion()
  // The latest pointer press, so its click knows whether the card was already lifted. Focus
  // lifts the card before the click arrives, so `isLifted` alone would be too late.
  const pressRef = useRef(null)
  const liquid = useLiquidHover()
  const ripple = useRipple()
  const tilt = useCardTilt()
  const flip = useMotionValue(0)
  const drag = useDeckDrag({
    onHold: onLift,
    onStart: () => {
      // Let go of the press squash and cursor lean: the card is in the hand now.
      liquid.handlers.onPointerCancel?.()
      onStart()
    },
    onMove,
    onEnd,
  })

  const handlePointerEnter = (event) => {
    liquid.handlers.onPointerEnter?.(event)
    // Touch "hover" fires right before a tap; lifting is left to the tap or hold there.
    if (event.pointerType === 'mouse') onLift()
  }

  const handlePointerDown = (event) => {
    pressRef.current = { pointerType: event.pointerType, wasLifted: isLifted }
    liquid.handlers.onPointerDown?.(event)
    ripple.spawn(event)
    tilt.track(event)
    drag.handlers.onPointerDown(event)
  }

  const handlePointerMove = (event) => {
    drag.handlers.onPointerMove(event)
    // Leaning toward the cursor is for hovering; a pressed or dragged card keeps still under it.
    if (event.pointerType !== 'mouse' || event.buttons !== 0) return
    liquid.handlers.onPointerMove?.(event)
    tilt.track(event)
  }

  const handlePointerUp = (event) => {
    liquid.handlers.onPointerUp?.(event)
    drag.handlers.onPointerUp(event)
  }

  const handlePointerCancel = (event) => {
    liquid.handlers.onPointerCancel?.(event)
    drag.handlers.onPointerCancel(event)
  }

  const handlePointerLeave = (event) => {
    liquid.handlers.onPointerLeave?.(event)
    tilt.reset()
  }

  const handleClick = () => {
    const press = pressRef.current
    pressRef.current = null
    const isFirstTap = press && press.pointerType !== 'mouse' && !press.wasLifted
    if (isFirstTap) onLift({ isTap: true })
    else onOpen()
  }

  const handleKeyDown = (event) => {
    pressRef.current = null
    if (event.key === 'Escape') drag.cancelDrag()
    else if (event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      onMoveBy(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    // The box ignores pointers: it stays upright in the middle of the deck, where it would cover
    // the cards fanned out behind it.
    <motion.li
      style={{ ...drag.style, zIndex }}
      className="pointer-events-none absolute h-44 w-30 sm:h-64 sm:w-44 md:h-72 md:w-48"
    >
      <motion.button
        type="button"
        aria-label={`Open ${image.alt}`}
        aria-haspopup="dialog"
        data-cursor={DRAG_LABEL}
        aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight"
        {...drag.handlers}
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
        onFocus={() => onLift()}
        onBlur={onDrop}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        initial={shouldReduceMotion ? false : INTRO_POSE}
        animate={hasEnteredView || shouldReduceMotion ? { ...pose, opacity: 1 } : INTRO_POSE}
        onAnimationComplete={onPoseSettled}
        transition={shouldReduceMotion ? { duration: 0 } : { delay, ...transition }}
        className={cn(
          // A layer of its own from the start: making fifteen as a shuffle begins drops frames.
          'pointer-events-auto block size-full origin-bottom will-change-transform touch-pinch-zoom select-none rounded-2xl outline-none perspective-[900px] [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-sky-500 dark:focus-visible:ring-offset-canvas',
          isDragging ? 'cursor-grabbing' : 'cursor-pointer',
        )}
      >
        <motion.div
          initial={false}
          animate={{ rotateY: isFaceDown ? 180 : 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { ...FLIP, delay }}
          style={{ rotateY: flip }}
          className="relative size-full perspective-[900px]"
        >
          <DeckCardFace
            ref={liquid.triggerRef}
            image={image}
            isLifted={isLifted}
            isDragging={isDragging}
            style={{ ...tilt.tiltStyle, ...liquid.triggerStyle }}
            glareStyle={tilt.glareStyle}
            ripple={ripple}
          />
          {isShuffling && <DeckCardBack flip={flip} />}
        </motion.div>
      </motion.button>
    </motion.li>
  )
}
