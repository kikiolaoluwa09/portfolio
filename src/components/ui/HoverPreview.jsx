import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import LiquidGlass from '../glass/LiquidGlass'

// A short open delay stops the card flashing when the cursor just passes over the button.
const OPEN_DELAY_MS = 150
const CLOSE_DELAY_MS = 100
const ENTER_SPRING = { type: 'spring', stiffness: 340, damping: 24, mass: 0.75 }
const EXIT_TWEEN = { duration: 0.12, ease: 'easeIn' }
const HIDDEN = { opacity: 0, y: 18, scale: 0.72, borderRadius: 9999 }
const SHOWN = { opacity: 1, y: 0, scale: 1, borderRadius: 16 }

/**
 * Wraps a button and pops a glass card above it on mouse hover or
 * keyboard focus. Touch taps just follow the link. The card itself is mouse-only chrome
 * (aria-hidden); screen readers get `description` through `aria-describedby={id}`, which the
 * trigger must set.
 *
 * @param {{ id: string, href: string, description: string, external?: boolean, images?: (string | null)[],
 *   card: import('react').ReactNode, children: import('react').ReactNode }} props
 */
export default function HoverPreview({ id, href, description, external = true, images = [], card, children }) {
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef(undefined)
  const hasWarmedRef = useRef(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => () => clearTimeout(timerRef.current), [])

  // Fetch the card's images on first intent so they're ready by the time it opens.
  function warmImages() {
    if (hasWarmedRef.current) return
    hasWarmedRef.current = true
    for (const src of images) {
      if (src) new Image().src = src
    }
  }

  function setOpenAfter(open, delay) {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setIsOpen(open), delay)
  }

  function handlePointerEnter(event) {
    if (event.pointerType !== 'mouse') return
    warmImages()
    setOpenAfter(true, OPEN_DELAY_MS)
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== 'mouse') return
    setOpenAfter(false, CLOSE_DELAY_MS)
  }

  function handleFocus(event) {
    // Only keyboard focus: a touch tap focuses the link too, and would leave the card open.
    if (!event.target.matches(':focus-visible')) return
    warmImages()
    setOpenAfter(true, 0)
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpenAfter(false, 0)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && isOpen) {
      event.stopPropagation()
      setOpenAfter(false, 0)
    }
  }

  return (
    <div
      className="relative inline-flex"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {children}
      <span id={id} className="sr-only">
        {description}
      </span>

      <AnimatePresence>
        {isOpen && (
          <LiquidGlass
            as={motion.a}
            aria-hidden="true"
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            tabIndex={-1}
            radius={16}
            strength="strong"
            aberration={false}
            initial={shouldReduceMotion ? { opacity: 0 } : HIDDEN}
            animate={shouldReduceMotion ? { opacity: 1 } : SHOWN}
            exit={shouldReduceMotion ? { opacity: 0 } : { ...HIDDEN, transition: EXIT_TWEEN }}
            transition={shouldReduceMotion ? { duration: 0 } : ENTER_SPRING}
            style={{ x: '-50%', transformOrigin: 'bottom center' }}
            className="group absolute bottom-full left-1/2 z-30 block w-80 max-w-[calc(100vw-2rem)] cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
          >
            {card}
          </LiquidGlass>
        )}
      </AnimatePresence>
    </div>
  )
}
