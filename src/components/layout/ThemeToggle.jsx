import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../../theme/useTheme'
import Button from '../ui/Button'
import WaterRing from '../ui/WaterRing'

// The icons swap like a drop turning over: the old one spins out and shrinks fast, the new
// one spins in on an underdamped spring and overshoots before settling.
const ICON_IN = { type: 'spring', stiffness: 300, damping: 22 }
const ICON_OUT = { duration: 0.12, ease: [0.4, 0, 1, 1] }
const HIDDEN_BEFORE = { opacity: 0, scale: 0.3, rotate: -120 }
const HIDDEN_AFTER = { opacity: 0, scale: 0.3, rotate: 120, transition: ICON_OUT }
const SHOWN = { opacity: 1, scale: 1, rotate: 0 }

/** Navbar theme switch: the sun and moon morph on a spring, and the new theme opens out of the button. */
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const [switches, setSwitches] = useState(0)
  const Icon = isDark ? Moon : Sun

  const handleClick = (event) => {
    toggleTheme(event.currentTarget)
    setSwitches((current) => current + 1)
  }

  return (
    <Button
      variant="icon"
      size="icon"
      onClick={handleClick}
      data-cue="toggle"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="h-10 w-10 shrink-0 text-ink hover:bg-mist-strong sm:h-11 sm:w-11 pointer-coarse:size-11 dark:text-white dark:hover:bg-white/10"
    >
      {switches > 0 && <WaterRing key={switches} />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          className="inline-flex"
          initial={shouldReduceMotion ? false : HIDDEN_BEFORE}
          animate={SHOWN}
          exit={shouldReduceMotion ? undefined : HIDDEN_AFTER}
          transition={shouldReduceMotion ? { duration: 0 } : ICON_IN}
        >
          <Icon
            aria-hidden="true"
            size={18}
            // The sun turns and the moon tips on its back.
            className="transition-transform duration-500 ease-jelly group-hover/button:rotate-90 group-active/button:rotate-90 motion-reduce:transition-none motion-reduce:transform-none dark:group-hover/button:-rotate-25 dark:group-active/button:-rotate-25"
          />
        </motion.span>
      </AnimatePresence>
    </Button>
  )
}
