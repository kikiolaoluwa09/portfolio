import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { IoPlay } from 'react-icons/io5'
import { cn } from '../../../lib/cn'

// The message pill pours out of the small one, wide first, and is sucked back in faster.
const SMALL = { scaleX: 0.36, scaleY: 0.66 }
const LARGE = { scaleX: 1, scaleY: 1 }
const GROW = {
  scaleX: { type: 'spring', stiffness: 420, damping: 27 },
  scaleY: { type: 'spring', stiffness: 340, damping: 22 },
}
const SHRINK = { ...SMALL, transition: { duration: 0.18, ease: [0.4, 0, 1, 1] } }
const TEXT_IN = { opacity: 1, transition: { delay: 0.12, duration: 0.18 } }
const TEXT_OUT = { opacity: 0, transition: { duration: 0.08 } }
const AT_ONCE = { duration: 0 }

// Black on a black screen would vanish, so a light edge traces it, as the glass does on a real one.
const pillClass = 'rounded-full bg-black shadow-[0_2px_10px_rgb(0_0_0/0.35)] ring-1 ring-white/35'

/**
 * The Dynamic Island. Short messages ("Link copied") open out of it, and a green play mark shows
 * in it during a slideshow.
 *
 * @param {{ message: string, isPlaying: boolean }} props
 */
export default function DynamicIsland({ message, isPlaying }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-x-0 top-3.5 z-50">
      <p role="status" className="sr-only">
        {message}
      </p>

      <div
        aria-hidden="true"
        className={cn('mx-auto flex h-9.25 w-31 items-center justify-between px-3', pillClass)}
      >
        <IoPlay
          className={cn(
            'size-4 text-green-400 transition-opacity duration-200 motion-reduce:transition-none',
            isPlaying ? 'opacity-100' : 'opacity-0',
          )}
        />
        {/* Camera: dark glass with a blue coating and a point of light */}
        <span className="relative flex size-4.5 items-center justify-center rounded-full bg-zinc-800 ring-1 ring-zinc-600">
          <span className="size-2.5 rounded-full bg-blue-950 ring-1 ring-blue-800" />
          <span className="absolute top-1 left-1 size-1 rounded-full bg-sky-200/80" />
        </span>
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            key="message"
            aria-hidden="true"
            initial={shouldReduceMotion ? false : SMALL}
            animate={LARGE}
            exit={shouldReduceMotion ? { opacity: 0, transition: AT_ONCE } : SHRINK}
            transition={shouldReduceMotion ? AT_ONCE : GROW}
            className={cn('absolute inset-x-7 top-0 origin-top', pillClass)}
          >
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={TEXT_IN}
              exit={TEXT_OUT}
              className="truncate px-5 text-center text-sm leading-14 font-semibold text-white"
            >
              {message}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
