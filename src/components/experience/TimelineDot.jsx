import { motion } from 'framer-motion'
import { usePopReveal } from '../../hooks/usePopReveal'
import { popVariants } from '../../lib/jelly'
import { cn } from '../../lib/cn'

/**
 * A role's dot on the timeline. It pops in as the role arrives and swells while the role
 * (`group/role`) is hovered; the current role's dot sends out slow rings, like a drop landing.
 *
 * @param {{ isCurrent?: boolean }} props
 */
export default function TimelineDot({ isCurrent }) {
  const popReveal = usePopReveal(popVariants)

  return (
    <motion.span
      aria-hidden="true"
      {...popReveal}
      className="absolute top-3.5 left-2.5 z-10 -translate-x-1/2 md:left-[19rem]"
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-line bg-white ring-4 ring-paper transition-[color,border-color,scale] duration-300 ease-jelly group-hover/role:scale-130 group-hover/role:border-accent motion-reduce:transition-none motion-reduce:group-hover/role:scale-100 sm:h-4 sm:w-4 dark:border-gray-600 dark:bg-canvas dark:ring-canvas dark:group-hover/role:border-gray-400">
        {isCurrent && (
          <span className="absolute inset-0 rounded-full border-2 border-accent/50 motion-safe:animate-water-ring dark:border-white/40" />
        )}
        <span
          className={cn('h-1.5 w-1.5 rounded-full', isCurrent ? 'bg-accent dark:bg-white' : 'bg-gray-400 dark:bg-gray-500')}
        />
      </span>
    </motion.span>
  )
}
