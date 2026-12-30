import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import Liquid from '../ui/Liquid'

// Both bubbles slide between links on an underdamped spring, so they stretch toward the next one
// and wobble as they land. The hover bubble is lighter on its feet.
const ACTIVE_SPRING = { type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }
const HOVER_SPRING = { type: 'spring', stiffness: 520, damping: 34, mass: 0.6 }

/**
 * A navbar link. The section in view carries a solid bubble and its label wobbles as it arrives; a
 * fainter bubble follows the mouse from link to link.
 *
 * @param {{ id: string, label: string, isActive: boolean, isHovered: boolean, onHover: () => void }} props
 */
export default function NavLink({ id, label, isActive, isHovered, onHover }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <li onPointerEnter={(event) => event.pointerType === 'mouse' && onHover()}>
      <Liquid ripple className="rounded-full">
        <a
          href={`#${id}`}
          data-cue="select"
          aria-current={isActive ? 'location' : undefined}
          className={cn(
            'relative inline-flex cursor-pointer items-center rounded-full px-2 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 max-[359px]:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent pointer-coarse:min-h-11 sm:px-4 sm:py-2.5 sm:text-[15px] dark:focus-visible:ring-sky-400/80',
            isActive
              ? 'text-ink dark:text-white'
              : 'text-ink-muted hover:text-ink active:text-ink dark:text-gray-200 dark:hover:text-white dark:active:text-white',
          )}
        >
          {isHovered && !isActive && (
            <motion.span
              layoutId="nav-hover-bubble"
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gray-900/5 dark:bg-white/8"
              transition={shouldReduceMotion ? { duration: 0 } : HOVER_SPRING}
            />
          )}
          {isActive && (
            <motion.span
              layoutId="nav-active-bubble"
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gray-900/10 dark:bg-white/16"
              transition={shouldReduceMotion ? { duration: 0 } : ACTIVE_SPRING}
            />
          )}
          <span className={cn('relative inline-block', isActive && 'motion-safe:animate-jelly')}>{label}</span>
        </a>
      </Liquid>
    </li>
  )
}
