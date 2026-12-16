import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useLiquidHover } from '../../hooks/useLiquidHover'
import { useRipple } from '../../hooks/useRipple'
import { cn } from '../../lib/cn'
import Ripples from '../ui/Ripples'
import LiftLens from './LiftLens'

const POSE_SPRING = { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 }
const TILT_SPRING = { stiffness: 260, damping: 22 }
const MAX_TILT_DEG = 10
const INTRO_STAGGER_SECONDS = 0.035
const INTRO_POSE = { x: 0, y: 12, rotate: 0, scale: 0.88, opacity: 1 }

/**
 * One photo in the deck. The outer button carries the fan pose; the inner face
 * tilts in 3D toward the cursor with a glare that follows it (mouse only), and wobbles like
 * water on hover and press. The lifted card alone gets a glass lens: one refraction filter at a
 * time keeps the fanning deck smooth. Lifting zooms the photo slightly inside its frame, and a
 * press sends a water ripple across it.
 */
export default function DeckCard({
  ref,
  index,
  count,
  image,
  pose,
  zIndex,
  isLifted,
  hasEnteredView,
  introComplete,
  onIntroComplete,
  onLift,
  onDrop,
  onOpen,
}) {
  const shouldReduceMotion = useReducedMotion()
  const liquid = useLiquidHover()
  const ripple = useRipple()
  const targetPose = { ...pose, opacity: 1 }
  const animatePose = hasEnteredView || shouldReduceMotion ? targetPose : INTRO_POSE
  const introDelay = hasEnteredView && !introComplete ? index * INTRO_STAGGER_SECONDS : 0

  // Cursor position over the card, normalised to 0..1 (0.5 = centre).
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]), TILT_SPRING)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]), TILT_SPRING)
  // The glare is a pre-drawn highlight twice the card's size, centred on its top-left corner and
  // moved by transform, so following the cursor never repaints. Translate % is of its own size
  // (2x the card), hence the 50%.
  const glareX = useTransform(pointerX, (value) => `${value * 50}%`)
  const glareY = useTransform(pointerY, (value) => `${value * 50}%`)

  const handlePointerLeave = (event) => {
    liquid.handlers.onPointerLeave?.(event)
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  const handlePointerEnter = (event) => {
    liquid.handlers.onPointerEnter?.(event)
    // Touch and pen "hover" fire right before a tap; lifting is left to focus/click there.
    if (event.pointerType === 'mouse') onLift()
  }

  const handlePointerMove = (event) => {
    liquid.handlers.onPointerMove?.(event)
    if (event.pointerType !== 'mouse' || shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={`Open ${image.alt}`}
      aria-haspopup="dialog"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={(event) => {
        liquid.handlers.onPointerDown?.(event)
        ripple.spawn(event)
      }}
      onPointerUp={liquid.handlers.onPointerUp}
      onPointerCancel={liquid.handlers.onPointerCancel}
      onFocus={onLift}
      onBlur={onDrop}
      onClick={onOpen}
      initial={shouldReduceMotion ? false : INTRO_POSE}
      animate={animatePose}
      onAnimationComplete={index === count - 1 && hasEnteredView ? onIntroComplete : undefined}
      transition={shouldReduceMotion ? { duration: 0 } : { ...POSE_SPRING, delay: introDelay }}
      style={{ zIndex }}
      className="absolute h-44 w-30 origin-bottom cursor-pointer rounded-2xl outline-none perspective-[900px] focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:h-64 sm:w-44 md:h-72 md:w-48 dark:focus-visible:ring-offset-canvas"
    >
      <motion.div
        ref={liquid.triggerRef}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, ...liquid.triggerStyle }}
        className={cn(
          'relative h-full w-full overflow-hidden rounded-2xl text-white border-2 border-white/90 bg-zinc-100 transition-shadow duration-300 dark:border-zinc-700/90 dark:bg-zinc-900',
          isLifted
            ? 'shadow-[0_28px_48px_-14px_rgba(0,0,0,0.55)]'
            : 'shadow-[0_18px_38px_-12px_rgba(0,0,0,0.45)]',
        )}
      >
        <img
          src={image.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cn(
            'h-full w-full select-none object-cover transition-transform duration-500 ease-jelly motion-reduce:transition-none',
            isLifted && 'scale-[1.06] motion-reduce:scale-100',
          )}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-white/15"
        />
        <LiftLens isLifted={isLifted} />
        <Ripples ripples={ripple.ripples} onDone={ripple.remove} />
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isLifted ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.span
              style={{ x: glareX, y: glareY }}
              className="absolute -top-full -left-full h-[200%] w-[200%] bg-[radial-gradient(circle,rgb(255_255_255/0.3),transparent_45%)]"
            />
          </motion.div>
        )}
      </motion.div>
    </motion.button>
  )
}
