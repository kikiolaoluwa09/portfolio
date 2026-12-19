import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import Ripples from '../ui/Ripples'
import LiftLens from './LiftLens'

/**
 * The front of a deck card: photo, glass lens, glare and ripples. It tilts and wobbles
 * through `style`. The lens is on the lifted card only, and off while it is dragged, so a
 * refraction filter never has to re-render on every frame of a drag.
 *
 * @param {{ ref: import('react').Ref<HTMLDivElement>, image: { src: string, alt: string },
 *   isLifted: boolean, isDragging: boolean, style: object, glareStyle: object,
 *   ripple: ReturnType<typeof import('../../hooks/useRipple').useRipple> }} props
 */
export default function DeckCardFace({ ref, image, isLifted, isDragging, style, glareStyle, ripple }) {
  const shouldReduceMotion = useReducedMotion()
  const isRaised = isLifted || isDragging

  return (
    <>
      {/* Fading a ready-made shadow is cheap; animating box-shadow repaints it every frame. */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 rounded-2xl shadow-[0_28px_48px_-10px_rgba(0,0,0,0.5)] transition-opacity duration-300 motion-reduce:transition-none',
          isRaised ? 'opacity-100' : 'opacity-0',
        )}
      />
      <motion.div
        ref={ref}
        style={shouldReduceMotion ? undefined : style}
        className="absolute inset-0 overflow-hidden rounded-2xl border-2 border-white/90 bg-mist text-white shadow-[0_18px_38px_-12px_rgba(0,0,0,0.45)] dark:border-zinc-700/90 dark:bg-zinc-900"
      >
        <img
          src={image.src}
          alt=""
          loading="lazy"
          // Paint the photo in the same frame as the card, never a blank card first.
          decoding="sync"
          draggable={false}
          className={cn(
            // Pressing a photo directly offers the phone's "save image" menu; press the card instead.
            'pointer-events-none h-full w-full select-none object-cover transition-transform duration-500 ease-jelly motion-reduce:transition-none',
            isRaised && 'scale-[1.06] motion-reduce:scale-100',
          )}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-white/15"
        />
        <LiftLens isLifted={isLifted && !isDragging} />
        <Ripples ripples={ripple.ripples} onDone={ripple.remove} />
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isRaised ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.span
              style={glareStyle}
              className="absolute -top-full -left-full h-[200%] w-[200%] bg-[radial-gradient(circle,rgb(255_255_255/0.3),transparent_45%)]"
            />
          </motion.div>
        )}
      </motion.div>
    </>
  )
}
