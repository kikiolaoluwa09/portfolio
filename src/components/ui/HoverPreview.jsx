import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLiquidHover } from '../../hooks/useLiquidHover'
import { CARD_GLASS, CARD_GLASS_CLASS } from '../glass/cardGlass'
import LiquidGlass from '../glass/LiquidGlass'
import { cn } from '../../lib/cn'

// A short open delay stops the card flashing when the cursor just passes over the button.
const OPEN_DELAY_MS = 150
const CLOSE_DELAY_MS = 100
// The card rises out of the button like a droplet: height leads with a quick, bouncy spring,
// width follows on a slower one, so it stretches up before settling into shape.
const RISE_Y = { type: 'spring', stiffness: 420, damping: 20, mass: 0.9 }
const SPREAD_X = { type: 'spring', stiffness: 280, damping: 19, mass: 1 }
const FADE_IN = { duration: 0.18, ease: 'easeOut' }
// Exit retracts into the button, faster than the entrance.
const RETRACT = { duration: 0.16, ease: [0.4, 0, 1, 1] }
const DROPLET = { opacity: 0, y: 14, scaleX: 0.55, scaleY: 0.3 }
const SHOWN = { opacity: 1, y: 0, scaleX: 1, scaleY: 1 }
const ENTER_TRANSITION = { opacity: FADE_IN, y: RISE_Y, scaleY: RISE_Y, scaleX: SPREAD_X }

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
  const liquid = useLiquidHover()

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
    liquid.handlers.onPointerEnter?.(event)
    if (event.pointerType !== 'mouse') return
    warmImages()
    setOpenAfter(true, OPEN_DELAY_MS)
  }

  function handlePointerLeave(event) {
    liquid.handlers.onPointerLeave?.(event)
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
      onPointerMove={liquid.handlers.onPointerMove}
      onPointerDown={liquid.handlers.onPointerDown}
      onPointerUp={liquid.handlers.onPointerUp}
      onPointerCancel={liquid.handlers.onPointerCancel}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {/* Only measured, for the card's slosh: the Button inside does its own liquid response. */}
      <span ref={liquid.triggerRef} className="inline-flex">
        {children}
      </span>
      <span id={id} className="sr-only">
        {description}
      </span>

      <AnimatePresence>
        {isOpen && (
          // Centring lives on a static wrapper so the card's own transform is free for motion.
          // pb-2 bridges the gap so the cursor can travel from the button onto the card.
          <div className="absolute bottom-full left-1/2 z-30 w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 pb-2">
            <LiquidGlass
              as={motion.a}
              aria-hidden="true"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              tabIndex={-1}
              {...CARD_GLASS}
              initial={shouldReduceMotion ? { opacity: 0 } : DROPLET}
              animate={shouldReduceMotion ? { opacity: 1 } : SHOWN}
              exit={shouldReduceMotion ? { opacity: 0 } : { ...DROPLET, transition: RETRACT }}
              transition={shouldReduceMotion ? { duration: 0 } : ENTER_TRANSITION}
              style={{ ...liquid.cardStyle, transformOrigin: 'bottom center' }}
              className={cn('group block cursor-pointer', CARD_GLASS_CLASS)}
            >
              {card}
            </LiquidGlass>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
