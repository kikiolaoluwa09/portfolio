import { Glass } from '@onlymoein/liquidglass'
import { Moon, Sun } from 'lucide-react'
import { navItems } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import { useTheme } from '../../theme/useTheme'
import Button from '../ui/Button'

const sectionIds = navItems.map((item) => item.id)

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav aria-label="Main navigation" className="mx-auto w-fit max-w-[calc(100vw-1.5rem)]">
        <Glass
          data-theme={isDark ? 'dark' : 'light'}
          style={{ '--lg-transparency': 0.62 }}
          className="w-full rounded-full border border-gray-300/50 px-1.5 py-1.5 sm:px-3 dark:border-white/10"
        >
          <div className="relative z-10 flex min-w-0 items-center gap-0.5 sm:gap-2">
            <ul className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-1">
              {navItems.map(({ id, label }) => {
                const isActive = activeSection === id
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'inline-flex whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-semibold transition-colors duration-150 sm:px-4 sm:py-2.5 sm:text-sm',
                        isActive
                          ? 'text-cyan-800 underline decoration-cyan-700/60 decoration-2 underline-offset-4 dark:text-cyan-200 dark:decoration-cyan-300/70'
                          : 'text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white',
                      )}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>

            <span aria-hidden="true" className="mx-1 h-6 w-px bg-gray-900/10 sm:mx-2 dark:bg-white/10" />

            <Button
              variant="icon"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="h-10 w-10 shrink-0 border border-gray-900/10 bg-black/5 text-gray-900 shadow-sm sm:h-11 sm:w-11 dark:border-white/10 dark:bg-surface dark:text-white"
            >
              {isDark ? <Moon aria-hidden="true" size={16} /> : <Sun aria-hidden="true" size={16} />}
            </Button>
          </div>
        </Glass>
      </nav>
    </header>
  )
}
