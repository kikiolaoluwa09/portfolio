import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { navItems } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useHasScrolled } from '../../hooks/useHasScrolled'
import { useIntro } from '../../intro/useIntro'
import { cn } from '../../lib/cn'
import { jellyTransition } from '../../lib/jelly'
import LiquidGlass from '../glass/LiquidGlass'
import SoundToggle from '../ui/SoundToggle'
import NavLink from './NavLink'
import ScrollProgress from './ScrollProgress'
import ThemeToggle from './ThemeToggle'

const sectionIds = navItems.map((item) => item.id)

// Past this, content can be under the bar.
const CONTENT_UNDER_PX = 24
// Drops in with the Hero, once the loader's last stars have passed.
const ARRIVAL_DELAY_S = 1.05
const ABOVE_SCREEN = { y: -96, scaleX: 0.9, scaleY: 1.1 }
const IN_PLACE = { y: 0, scaleX: 1, scaleY: 1 }

/**
 * Floating glass navigation. It is clear at the top of the page; once content scrolls under it, a
 * layer of page colour fades in so the links stay readable over photos and text.
 */
export default function Navbar() {
  const activeSection = useActiveSection(sectionIds)
  const hasContentUnder = useHasScrolled(CONTENT_UNDER_PX)
  const shouldReduceMotion = useReducedMotion()
  const { hasEntered } = useIntro()
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <motion.nav
        aria-label="Main navigation"
        initial={shouldReduceMotion ? false : ABOVE_SCREEN}
        animate={hasEntered || shouldReduceMotion ? IN_PLACE : ABOVE_SCREEN}
        transition={shouldReduceMotion ? { duration: 0 } : jellyTransition(ARRIVAL_DELAY_S)}
        className="mx-auto w-fit max-w-[calc(100vw-1.5rem)]"
      >
        {/* aberration={false}: the bar sits over scrolling content, so its filter reruns every scroll
            frame. One pass instead of three keeps scrolling smooth. */}
        <LiquidGlass radius="pill" aberration={false} className="w-full px-1.5 py-1.5 sm:px-3">
          {/* Fades by opacity; tinting the glass itself would repaint it on every frame. */}
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-0 rounded-full bg-paper/88 ring-1 ring-line transition-opacity duration-300 motion-reduce:transition-none dark:bg-canvas/85 dark:ring-white/12',
              hasContentUnder ? 'opacity-100' : 'opacity-0',
            )}
          />
          <div className="relative z-10 flex min-w-0 items-center gap-0.5 sm:gap-2">
            <ul
              onPointerLeave={() => setHoveredId(null)}
              className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-1"
            >
              {navItems.map(({ id, label }) => (
                <NavLink
                  key={id}
                  id={id}
                  label={label}
                  isActive={activeSection === id}
                  isHovered={hoveredId === id}
                  onHover={() => setHoveredId(id)}
                />
              ))}
            </ul>

            <span aria-hidden="true" className="mx-1 h-6 w-px bg-gray-900/15 sm:mx-2 dark:bg-white/20" />

            <SoundToggle />
            <ThemeToggle />
          </div>
          <ScrollProgress />
        </LiquidGlass>
      </motion.nav>
    </header>
  )
}
