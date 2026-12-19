import { motion, useReducedMotion } from 'framer-motion'
import { navItems } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import LiquidGlass from '../glass/LiquidGlass'
import Liquid from '../ui/Liquid'
import ScrollProgress from './ScrollProgress'
import ThemeToggle from './ThemeToggle'

const sectionIds = navItems.map((item) => item.id)

// The active marker is one bubble that slides between links on an underdamped spring, so it
// stretches toward the next section and wobbles as it lands.
const BUBBLE_SPRING = { type: 'spring', stiffness: 380, damping: 26, mass: 0.8 }

export default function Navbar() {
  const activeSection = useActiveSection(sectionIds)
  const shouldReduceMotion = useReducedMotion()

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav aria-label="Main navigation" className="mx-auto w-fit max-w-[calc(100vw-1.5rem)]">
        {/* aberration={false}: the bar sits over scrolling content, so its filter reruns every scroll
            frame. One pass instead of three keeps scrolling smooth. */}
        <LiquidGlass radius="pill" aberration={false} className="w-full px-1.5 py-1.5 sm:px-3">
          <div className="relative z-10 flex min-w-0 items-center gap-0.5 sm:gap-2">
            <ul className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-1">
              {navItems.map(({ id, label }) => {
                const isActive = activeSection === id
                return (
                  <li key={id}>
                    <Liquid ripple className="rounded-full">
                      <a
                        href={`#${id}`}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'relative inline-flex items-center whitespace-nowrap rounded-full px-2 py-2 text-[11px] pointer-coarse:min-h-11 font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-sky-400/80 sm:px-4 sm:py-2.5 sm:text-sm',
                          isActive
                            ? 'text-ink dark:text-white'
                            : 'text-ink-muted hover:text-ink dark:text-gray-300 dark:hover:text-white',
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-bubble"
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-gray-900/6 dark:bg-white/10"
                            transition={shouldReduceMotion ? { duration: 0 } : BUBBLE_SPRING}
                          />
                        )}
                        <span className="relative">{label}</span>
                      </a>
                    </Liquid>
                  </li>
                )
              })}
            </ul>

            <span aria-hidden="true" className="mx-1 h-6 w-px bg-gray-900/10 sm:mx-2 dark:bg-white/10" />

            <ThemeToggle />
          </div>
          <ScrollProgress />
        </LiquidGlass>
      </nav>
    </header>
  )
}
