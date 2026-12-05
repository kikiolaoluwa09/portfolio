import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Glass } from '@onlymoein/liquidglass'
import AnimatedButton from './AnimatedButton'
import FlaticonIcon from './FlaticonIcon'

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState('home')
  const { scrollY } = useScroll()

  const navItems = [
    { id: 'home', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experiences' },
  ]

  useMotionValueEvent(scrollY, 'change', () => {
    const activeItem = [...navItems].reverse().find((item) => {
      const section = document.getElementById(item.id)
      return section && section.getBoundingClientRect().top <= window.innerHeight * 0.3
    })
    setActiveSection(activeItem?.id ?? 'home')
  })

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (!element) return

    const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 80
    const targetTop = element.getBoundingClientRect().top + window.scrollY - headerBottom - 12

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    })
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav aria-label="Main navigation" className="mx-auto w-fit max-w-[calc(100vw-1.5rem)]">
        <Glass
          data-theme={darkMode ? 'dark' : 'light'}
          style={{ '--lg-transparency': 0.62 }}
          className={`w-full rounded-full border px-1.5 py-1.5 sm:px-3 ${
            darkMode ? 'border-white/10' : 'border-gray-300/50'
          }`}
        >
          <div className="relative z-10 flex min-w-0 items-center gap-0.5 sm:gap-2">
            <div className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-1">
              {navItems.map((item) => (
                <AnimatedButton
                  key={item.id}
                  darkMode={darkMode}
                  variant="ghost"
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  onClick={() => scrollToSection(item.id)}
                  className={`whitespace-nowrap rounded-full !px-2.5 py-2.5 text-xs font-semibold sm:!px-4 sm:text-sm ${
                    activeSection === item.id
                      ? darkMode
                        ? 'text-cyan-200 underline decoration-cyan-300/70 decoration-2 underline-offset-4'
                        : 'text-cyan-800 underline decoration-cyan-700/60 decoration-2 underline-offset-4'
                      : darkMode
                        ? 'text-gray-300 hover:text-white'
                        : 'text-gray-700 hover:text-gray-950'
                  }`}
                >
                  {item.label}
                </AnimatedButton>
              ))}
            </div>

            <span
              aria-hidden="true"
              className={`mx-1 h-6 w-px sm:mx-2 ${darkMode ? 'bg-white/10' : 'bg-gray-900/10'}`}
            />

            <AnimatedButton
              darkMode={darkMode}
              variant="icon"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`h-10 w-10 shrink-0 rounded-full border shadow-sm sm:h-11 sm:w-11 ${
                darkMode
                  ? 'border-white/10 bg-[#18181B] text-white'
                  : 'border-gray-900/10 bg-black/5 text-gray-900'
              }`}
            >
              <FlaticonIcon name={darkMode ? 'moon' : 'sun'} className="text-base" />
            </AnimatedButton>
          </div>
        </Glass>
      </nav>
    </header>
  )
}

export default Navbar
