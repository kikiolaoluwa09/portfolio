import { cn } from '../../lib/cn'

/**
 * What leads a progress line: a tiny paper plane in light mode, a star in dark mode. It points
 * right. `className` positions and turns it.
 */
export default function Traveller({ className }) {
  return (
    <span className={cn('absolute block', className)}>
      <svg viewBox="0 0 12 10" className="size-full fill-accent dark:hidden">
        <path d="M12 5 L0 0 L3 5 L0 10 Z" />
      </svg>
      <svg viewBox="0 0 10 10" className="hidden size-full fill-white dark:block">
        <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9 Z" />
      </svg>
    </span>
  )
}
