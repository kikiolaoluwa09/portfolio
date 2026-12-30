import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLiquidHover } from '../../hooks/useLiquidHover'
import { useLongPress } from '../../hooks/useLongPress'
import { PREVIEW_GLASS, PREVIEW_GLASS_CLASS } from '../glass/cardGlass'
import LiquidGlass from '../glass/LiquidGlass'
import { cn } from '../../lib/cn'
import { playCue } from '../../lib/sound'
import { previewPlacement } from './previewPlacement'

// A short open delay stops the card flashing when the cursor just passes over the button.
const OPEN_DELAY_MS = 150
const CLOSE_DELAY_MS = 100
// A card opened by touch closes once the visitor scrolls on; a twitch of the finger doesn't count.
const SCROLL_CLOSE_PX = 24
// The card rises out of the button like a droplet: height leads with a quick, bouncy spring,
// width follows on a slower one, so it stretches up before settling into shape.
const RISE_Y = { type: 'spring', stiffness: 300, damping: 24, mass: 0.9 }
const SPREAD_X = { type: 'spring', stiffness: 230, damping: 22, mass: 1 }
const FADE_IN = { duration: 0.18, ease: 'easeOut' }
// Exit retracts into the button, faster than the entrance.
const RETRACT = { duration: 0.16, ease: [0.4, 0, 1, 1] }
const SHOWN = { opacity: 1, y: 0, scaleX: 1, scaleY: 1 }
const ENTER_TRANSITION = { opacity: FADE_IN, y: RISE_Y, scaleY: RISE_Y, scaleX: SPREAD_X }

// Padding bridges the gap so the cursor can travel from the button onto the card.
const sides = {
  top: { className: 'bottom-full pb-2', origin: '100%', droplet: { opacity: 0, y: 14, scaleX: 0.55, scaleY: 0.3 } },
  bottom: { className: 'top-full pt-2', origin: '0%', droplet: { opacity: 0, y: -14, scaleX: 0.55, scaleY: 0.3 } },
}

/**
 * Wraps a button and pops a glass card out of it on mouse hover, keyboard focus, or touch and
 * hold. A quick tap still follows the link. After a hold the card stays open, so it can be
 * tapped; it closes on an outside press, scroll or Escape. The card itself is pointer-only
 * chrome (aria-hidden); screen readers get `description` through `aria-describedby={id}`, which
 * the trigger must set.
 *
 * @param {{ id: string, href: string, description: string, external?: boolean, images?: (string | null)[],
 *   card: import('react').ReactNode, children: import('react').ReactNode }} props
 */
export default function HoverPreview({ id, href, description, external = true, images = [], card, children }) {
  const [preview, setPreview] = useState(null) // { side, shift, isTouch } | null
  const rootRef = useRef(null)
  const timerRef = useRef(undefined)
  const hasWarmedRef = useRef(false)
  const shouldReduceMotion = useReducedMotion()
  const liquid = useLiquidHover()
  const longPress = useLongPress(() => {
    playCue('open')
    open({ isTouch: true })
  })
  const isOpen = preview !== null
  const isTouch = preview?.isTouch ?? false

  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    if (!isOpen) return undefined
    const close = () => {
      clearTimeout(timerRef.current)
      setPreview(null)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKeyDown)
    // The placement was measured for the old width.
    window.addEventListener('resize', close)

    // Mouse and keyboard close on leave and blur; touch has neither.
    const startY = window.scrollY
    const handlePress = (event) => {
      if (!rootRef.current?.contains(event.target)) close()
    }
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > SCROLL_CLOSE_PX) close()
    }
    if (isTouch) {
      document.addEventListener('pointerdown', handlePress, true)
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', close)
      document.removeEventListener('pointerdown', handlePress, true)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isOpen, isTouch])

  // Fetch the card's images on first intent so they're ready by the time it opens.
  function warmImages() {
    if (hasWarmedRef.current) return
    hasWarmedRef.current = true
    for (const src of images) {
      if (src) new Image().src = src
    }
  }

  function open({ isTouch }) {
    clearTimeout(timerRef.current)
    if (!rootRef.current) return
    const { clientWidth: width, clientHeight: height } = document.documentElement
    const placement = previewPlacement(rootRef.current.getBoundingClientRect(), { width, height })
    setPreview({ ...placement, isTouch })
  }

  function openAfter(delay) {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => open({ isTouch: false }), delay)
  }

  function closeAfter(delay) {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setPreview(null), delay)
  }

  function handlePointerEnter(event) {
    liquid.handlers.onPointerEnter?.(event)
    if (event.pointerType !== 'mouse') return
    warmImages()
    // Coming back from the card to the button must not re-measure an open card.
    if (isOpen) clearTimeout(timerRef.current)
    else openAfter(OPEN_DELAY_MS)
  }

  function handlePointerLeave(event) {
    liquid.handlers.onPointerLeave?.(event)
    if (event.pointerType !== 'mouse') return
    closeAfter(CLOSE_DELAY_MS)
  }

  function handlePointerDown(event) {
    liquid.handlers.onPointerDown?.(event)
    if (event.pointerType !== 'mouse') warmImages()
  }

  function handleFocus(event) {
    // Only keyboard focus: a touch tap focuses the link too, and would leave the card open.
    if (isOpen || !event.target.matches(':focus-visible')) return
    warmImages()
    openAfter(0)
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) closeAfter(0)
  }

  // Following the link from a touch card shouldn't leave it open for when the visitor returns.
  function handleClick() {
    if (isTouch) closeAfter(0)
  }

  const side = sides[preview?.side ?? 'top']

  return (
    <div
      ref={rootRef}
      // Lets what is behind the clear card step back while it is open (see Hero).
      data-preview-open={isOpen ? id : undefined}
      className="relative inline-flex"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={liquid.handlers.onPointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={liquid.handlers.onPointerUp}
      onPointerCancel={liquid.handlers.onPointerCancel}
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {/* Measured for the card's slosh; the Button inside does its own liquid response. The hold
          handlers stop here, outside the card, so a slow tap on the open card still counts.
          Selection and iOS's link callout would otherwise interrupt a hold. */}
      <span
        ref={liquid.triggerRef}
        className="inline-flex select-none [-webkit-touch-callout:none]"
        {...longPress.handlers}
      >
        {children}
      </span>
      <span id={id} className="sr-only">
        {description}
      </span>

      <AnimatePresence>
        {preview && (
          // Position lives on a static wrapper so the card's own transform is free for motion.
          <div
            style={{ marginLeft: preview.shift }}
            className={cn('absolute left-1/2 z-30 w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2', side.className)}
          >
            <LiquidGlass
              as={motion.a}
              aria-hidden="true"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              tabIndex={-1}
              {...PREVIEW_GLASS}
              initial={shouldReduceMotion ? { opacity: 0 } : side.droplet}
              animate={shouldReduceMotion ? { opacity: 1 } : SHOWN}
              exit={shouldReduceMotion ? { opacity: 0 } : { ...side.droplet, transition: RETRACT }}
              transition={shouldReduceMotion ? { duration: 0 } : ENTER_TRANSITION}
              // Grows from the button even when the card is shifted to stay on screen.
              style={{ ...liquid.cardStyle, transformOrigin: `calc(50% - ${preview.shift}px) ${side.origin}` }}
              className={cn('group block cursor-pointer', PREVIEW_GLASS_CLASS)}
            >
              {card}
            </LiquidGlass>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
