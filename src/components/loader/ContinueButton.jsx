import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import LiquidGlass from '../glass/LiquidGlass'
import Liquid from '../ui/Liquid'

// Beads out of its corner like a drop, stretching wide before it settles.
const HIDDEN = { opacity: 0, scaleX: 0.25, scaleY: 0.6 }
const SHOWN = { opacity: 1, scaleX: 1, scaleY: 1 }
const ARRIVAL = {
  scaleX: { type: 'spring', stiffness: 210, damping: 14 },
  scaleY: { type: 'spring', stiffness: 320, damping: 15 },
  opacity: { duration: 0.2 },
}
// A bold lens with a little magnification, so the orange disc visibly bends as it passes under it.
const LENS = { bezel: 18, thickness: 30, ior: 1.6, magnify: 0.12 }
const arrowClass =
  'absolute inset-0 m-auto transition-transform duration-450 ease-jelly motion-reduce:transition-none'

/**
 * The loader's one action: a liquid glass lens over an orange disc. The disc breathes under the
 * arrow until the pointer or finger arrives, then floods the whole pill while the arrow flies off
 * and a new one takes its place. Now and then a glint crosses the glass.
 *
 * @param {{ ref: import('react').Ref<HTMLButtonElement>, onClick: () => void }} props
 */
export default function ContinueButton({ ref, onClick }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : HIDDEN}
      animate={SHOWN}
      transition={shouldReduceMotion ? { duration: 0 } : ARRIVAL}
      className="origin-right"
    >
      <Liquid ripple className="group/continue rounded-full text-ink dark:text-white">
        {/* Behind the glass, so the lens refracts it. Clipped here: the glass needs its shadow. */}
        <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute top-1 right-1 size-10 transition-[scale] duration-500 ease-out group-hover/continue:scale-[10] group-active/continue:scale-[10] motion-reduce:transition-none">
            <span className="block size-full rounded-full bg-signal motion-safe:animate-breathe" />
          </span>
        </span>

        <LiquidGlass
          as="button"
          ref={ref}
          type="button"
          onClick={onClick}
          {...LENS}
          className="flex h-12 cursor-pointer items-center gap-3 pr-1 pl-6 text-lg font-bold transition-colors duration-300 outline-none group-hover/continue:text-ink group-active/continue:text-ink focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-sky-400/80 dark:focus-visible:ring-offset-canvas"
        >
          <span className="relative z-10">Continue</span>
          <span aria-hidden="true" className="relative z-10 size-10 overflow-hidden rounded-full text-ink">
            <ArrowUpRight
              size={20}
              strokeWidth={2.5}
              className={`${arrowClass} group-hover/continue:translate-x-10 group-hover/continue:-translate-y-10 group-active/continue:translate-x-10 group-active/continue:-translate-y-10`}
            />
            <ArrowUpRight
              size={20}
              strokeWidth={2.5}
              className={`${arrowClass} -translate-x-10 translate-y-10 group-hover/continue:translate-x-0 group-hover/continue:translate-y-0 group-active/continue:translate-x-0 group-active/continue:translate-y-0`}
            />
          </span>
          <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute inset-y-0 left-0 w-8 -translate-x-16 -skew-x-20 bg-white/45 motion-safe:animate-glint dark:bg-white/20" />
          </span>
        </LiquidGlass>
      </Liquid>
    </motion.div>
  )
}
