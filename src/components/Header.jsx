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
    setIsThemeTransitioning(true)
    toggleDarkMode()
    window.setTimeout(() => setIsThemeTransitioning(false), shouldReduceMotion ? 100 : 750)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed inset-x-0 top-2 z-50 px-2 transition-all duration-300 sm:top-4 sm:px-4"
    >
      <div className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${
        isScrolled
          ? darkMode 
            ? 'bg-gradient-to-b from-zinc-900/65 via-zinc-900/50 to-black/45 backdrop-blur-2xl border border-white/12 shadow-[0_20px_45px_-28px_rgba(0,0,0,0.7)]'
            : 'bg-gradient-to-b from-white/80 via-white/72 to-white/60 backdrop-blur-2xl border border-white/60 shadow-[0_20px_45px_-28px_rgba(17,24,39,0.3)]'
          : darkMode
            ? 'bg-gradient-to-b from-zinc-900/48 via-zinc-900/38 to-black/28 backdrop-blur-xl border border-white/8'
            : 'bg-gradient-to-b from-white/58 via-white/46 to-white/32 backdrop-blur-xl border border-white/45'
      }`}>
        <div className={`pointer-events-none absolute inset-0 ${
          darkMode
            ? 'bg-[radial-gradient(110%_70%_at_15%_0%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(95%_70%_at_90%_0%,rgba(167,139,250,0.12),transparent_60%)]'
            : 'bg-[radial-gradient(110%_70%_at_15%_0%,rgba(255,255,255,0.9),transparent_58%),radial-gradient(95%_70%_at_90%_0%,rgba(216,180,254,0.42),transparent_62%)]'
        }`} />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-5 sm:py-4 md:px-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`font-heading text-xl font-bold cursor-pointer bg-linear-to-r ${
              darkMode 
                ? 'from-white to-gray-300' 
                : 'from-gray-900 to-gray-600'
            } bg-clip-text text-transparent`}
            onClick={() => scrollToSection('home')}
          >
            Kuks
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <AnimatedButton
                key={item.id}
                darkMode={darkMode}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`min-w-20 px-3.5 py-2.5 rounded-xl transition-all duration-300 ${
                  darkMode
                    ? 'text-gray-100 hover:text-white hover:bg-white/8'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/65'
                }`}
              >
                {item.label}
              </AnimatedButton>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-2 md:gap-4">
            {/* Mobile Menu Button */}
            <AnimatedButton
              darkMode={darkMode}
              variant="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </AnimatedButton>
          </div>
        </nav>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`md:hidden overflow-hidden transition-colors duration-300 border-t ${
            darkMode 
              ? 'bg-black/50 border-gray-800/30' 
              : 'bg-white/50 border-gray-200/30'
          }`}
        >
          <div className="space-y-2 px-3 py-3 sm:px-5 sm:py-4">
            {navItems.map((item, index) => (
              <AnimatedButton
                key={item.id}
                darkMode={darkMode}
                variant="ghost"
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  x: isMenuOpen ? 0 : -20
                }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                onClick={() => scrollToSection(item.id)}
                contentClassName="w-full justify-start"
                className={`block w-full rounded-xl px-4 py-3 text-left transition-all duration-300 ${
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
      </div>

      <AnimatePresence>
        {isThemeTransitioning && (
          <motion.div
            key={darkMode ? 'dark-theme' : 'light-theme'}
            initial={{
              clipPath: shouldReduceMotion
                ? 'circle(100% at 50% 50%)'
                : 'circle(0% at calc(100% - 2rem) 6.5rem)',
              opacity: shouldReduceMotion ? 0 : 1,
            }}
            animate={{
              clipPath: 'circle(150% at calc(100% - 2rem) 6.5rem)',
              opacity: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.7, ease: [0.76, 0, 0.24, 1] }}
            className={`pointer-events-none fixed inset-0 z-[55] ${
              darkMode ? 'bg-[#18181B]' : 'bg-white'
            }`}
          />
        )}
      </AnimatePresence>

      <div className="fixed right-3 top-20 z-[60] sm:right-6 sm:top-24">
        <AnimatedButton
          darkMode={darkMode}
          variant="icon"
          onClick={handleThemeToggle}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`h-12 w-12 border shadow-xl ${
            darkMode
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-gray-300/70 bg-white/80 text-gray-900 hover:bg-white'
          }`}
        >
          <motion.div
            initial={false}
            animate={{ rotate: darkMode ? 0 : 180, scale: isThemeTransitioning ? 1.15 : 1 }}
            transition={{ duration: 0.35 }}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.div>
        </AnimatedButton>
      </div>
    </motion.header>
  )
}

export default Header