import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '../../lib/cn'
import Liquid from './Liquid'

// Gone after this much scrolling: it has done its job.
const FADE_OVER_PX = 180
const POP_SPRING = { type: 'spring', stiffness: 320, damping: 16 }

/**
 * Hand-drawn arrow at the foot of the Hero that nods toward the next section and fades as the
 * visitor scrolls.
 *
 * @param {{ href: string, label: string, play: boolean, delay?: number, className?: string }} props
 *   `play` starts its entrance, `delay` seconds later
 */
export default function ScrollCue({ href, label, play, delay = 0, className }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isVisible = useInView(ref)
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, FADE_OVER_PX], [1, 0])

  return (
    <motion.div ref={ref} style={{ opacity }} className={className}>
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 0 }}
        animate={{ scale: play ? 1 : 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { ...POP_SPRING, delay }}
      >
        <Liquid ripple className="rounded-full">
          <a
            href={href}
            aria-label={label}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-muted outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-accent dark:text-gray-400 dark:hover:text-white dark:focus-visible:ring-sky-400/80"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn('h-7 motion-safe:animate-nod', !isVisible && '[animation-play-state:paused]')}
            >
              <path d="M12 3 Q9 12 12.5 27 M5 20 Q10 23 12.5 28 Q15 23 19 19.5" />
            </svg>
          </a>
        </Liquid>
      </motion.div>
    </motion.div>
  )
}
