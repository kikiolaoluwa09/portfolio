import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useState, useMemo } from 'react'
import AnimatedButton from './AnimatedButton'

const Header = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isThemeTransitioning, setIsThemeTransitioning] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  const navItems = useMemo(() => [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' }
  ], [])

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
    setIsMenuOpen(false)
  }

  const handleThemeToggle = () => {
    if (isThemeTransitioning) return
    setIsThemeTransitioning(true)
    toggleDarkMode()
    window.setTimeout(() => setIsThemeTransitioning(false), shouldReduceMotion ? 100 : 900)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-2 z-50 px-1.5 transition-all duration-300 sm:top-4 sm:px-4"
    >
      <nav className={`relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border px-2.5 py-2.5 backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-500 sm:px-5 sm:py-3.5 md:px-6 ${
        darkMode
          ? isScrolled
            ? 'border-white/12 bg-zinc-950/78 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]'
            : 'border-white/8 bg-zinc-950/62 shadow-[0_14px_32px_-24px_rgba(0,0,0,0.65)]'
          : isScrolled
            ? 'border-white/75 bg-white/78 shadow-[0_18px_40px_-24px_rgba(17,24,39,0.28)]'
            : 'border-white/55 bg-white/62 shadow-[0_14px_32px_-24px_rgba(17,24,39,0.2)]'
      }`}>
        <div className={`pointer-events-none absolute inset-0 ${
          darkMode
            ? 'bg-[radial-gradient(90%_100%_at_12%_0%,rgba(255,255,255,0.12),transparent_58%),radial-gradient(80%_100%_at_92%_0%,rgba(167,139,250,0.1),transparent_62%)]'
            : 'bg-[radial-gradient(90%_100%_at_12%_0%,rgba(255,255,255,0.78),transparent_58%),radial-gradient(80%_100%_at_92%_0%,rgba(216,180,254,0.3),transparent_62%)]'
        }`} />
        <div className="relative z-10 flex min-w-0 items-center justify-between gap-2">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`shrink-0 cursor-pointer font-heading text-lg font-bold bg-linear-to-r sm:text-xl ${
              darkMode 
                ? 'from-white to-gray-300' 
                : 'from-gray-900 to-gray-600'
            } bg-clip-text text-transparent`}
            onClick={() => scrollToSection('home')}
          >
            Kuks
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex lg:gap-1">
            {navItems.map((item) => (
              <AnimatedButton
                key={item.id}
                darkMode={darkMode}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`min-w-0 rounded-xl px-2.5 py-2 text-sm transition-all duration-300 lg:min-w-20 lg:px-3.5 lg:py-2.5 lg:text-base ${
                  darkMode
                    ? 'text-gray-100 hover:text-white hover:bg-white/8'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/65'
                }`}
              >
                {item.label}
              </AnimatedButton>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2 md:gap-4">
            <AnimatedButton
              darkMode={darkMode}
              variant="icon"
              onClick={handleThemeToggle}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`h-10 w-10 border shadow-lg sm:h-12 sm:w-12 ${
                darkMode
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  : 'border-gray-300/70 bg-white/80 text-gray-900 hover:bg-white'
              }`}
            >
              <motion.div
                initial={false}
                animate={{ rotate: darkMode ? 0 : 180, scale: isThemeTransitioning ? 1.15 : 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={darkMode ? 'sun' : 'moon'}
                    initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            </AnimatedButton>

            {/* Mobile Menu Button */}
            <AnimatedButton
              darkMode={darkMode}
              variant="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="md:hidden"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </AnimatedButton>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              id="mobile-navigation"
              key="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className={`relative z-10 overflow-hidden border-t transition-colors duration-300 md:hidden ${
                darkMode 
                  ? 'bg-black/50 border-gray-800/30' 
                  : 'bg-white/50 border-gray-200/30'
              }`}
            >
              <div className="space-y-1.5 px-2.5 py-2.5 sm:space-y-2 sm:px-5 sm:py-4">
                {navItems.map((item, index) => (
                  <AnimatedButton
                    key={item.id}
                    darkMode={darkMode}
                    variant="ghost"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => scrollToSection(item.id)}
                    contentClassName="w-full justify-start"
                    className={`block w-full rounded-xl px-3.5 py-2.5 text-left text-sm transition-all duration-300 sm:px-4 sm:py-3 sm:text-base ${
                      darkMode
                        ? 'text-gray-100 hover:text-white hover:bg-white/8'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/65'
                    }`}
                  >
                    {item.label}
                  </AnimatedButton>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isThemeTransitioning && (
          <motion.div
            key={darkMode ? 'dark-theme' : 'light-theme'}
            initial={{ opacity: 0 }}
            animate={{ opacity: shouldReduceMotion ? 0.2 : 0.32 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none fixed inset-0 z-[55] ${
              darkMode ? 'bg-[#18181B]' : 'bg-white'
            }`}
          />
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header