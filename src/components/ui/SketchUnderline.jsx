import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { cn } from '../../lib/cn'

/**
 * A quick pencil stroke under a card's title. With a mouse it draws while the card (`group`) is
 * hovered and runs back when it is left; touch has no hover, so there it draws once as the title
 * scrolls in. Place it inside a `relative` title: it takes no space of its own.
 */
export default function SketchUnderline() {
  const ref = useRef(null)
  const isFinePointer = useFinePointer()
  const hasBeenSeen = useInView(ref, { once: true, amount: 1 })
  const isDrawn = !isFinePointer && hasBeenSeen

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 120 8"
      fill="none"
      className="pointer-events-none absolute top-full left-0 h-2 w-24 text-accent/60 sm:w-30 dark:text-gray-500"
    >
      <path
        d="M2 5 Q28 1 58 4 T117 3 Q92 4 78 7"
        pathLength="1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        // Just over 1, so the round cap doesn't leave a dot showing at the start.
        strokeDasharray="1.05 1.05"
        className={cn(
          'transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none',
          isDrawn ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:1.05] group-hover:[stroke-dashoffset:0]',
        )}
      />
    </svg>
  )
}
