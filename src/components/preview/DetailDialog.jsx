import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { useModalDialog } from '../../hooks/useModalDialog'
import { cn } from '../../lib/cn'
import { JELLY_HIDDEN, JELLY_SHOWN, jellyTransition } from '../../lib/jelly'
import { PREVIEW_GLASS, PREVIEW_GLASS_CLASS } from '../glass/cardGlass'
import LiquidGlass from '../glass/LiquidGlass'
import BulletList from '../ui/BulletList'
import Button from '../ui/Button'
import TechChips from '../ui/TechChips'
import ScreenCarousel from './ScreenCarousel'

// The same droplet as the LinkedIn and X previews, looser because it is bigger: height leads, width
// follows, and both wobble before they settle.
const TRAVEL = { type: 'spring', stiffness: 220, damping: 27 }
const RISE_Y = { type: 'spring', stiffness: 230, damping: 23 }
const SPREAD_X = { type: 'spring', stiffness: 180, damping: 20 }
const FADE_IN = { duration: 0.18, ease: 'easeOut' }
const ENTER = { x: TRAVEL, y: TRAVEL, scaleY: RISE_Y, scaleX: SPREAD_X, opacity: FADE_IN }
const RETRACT = { duration: 0.2, ease: [0.4, 0, 1, 1] }
const INSTANT = { duration: 0 }
const SHOWN = { opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1 }
const HIDDEN = { opacity: 0 }

// The hero preview cards' glass, with a wider edge because the pane is bigger.
const LENS = { ...PREVIEW_GLASS, radius: 28, bezel: 46, thickness: 62 }
// Its contents land one after another, like drops.
const CONTENT_DELAYS_S = [0.06, 0.14, 0.22]

/**
 * The open preview: a pane of liquid glass that grows out of the pressed card and shrinks back into
 * it. Close: Esc, a press outside, or the X.
 *
 * @param {{ origin: { x: number, y: number }, onClose: () => void, title: string, icon?: string,
 *   description: string, points: string[], technologies?: string[],
 *   screens: import('../../data/projects').Screen[], note?: string,
 *   children?: import('react').ReactNode }} props `children` are its links
 */
export default function DetailDialog({
  origin,
  onClose,
  title,
  icon,
  description,
  points,
  technologies = [],
  screens,
  note,
  children,
}) {
  const shouldReduceMotion = useReducedMotion()
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  // Bending a big pane while it grows is the most expensive frame on the site, so it starts on landing.
  const [hasLanded, setHasLanded] = useState(false)
  const droplet = { opacity: 0, ...origin, scaleX: 0.4, scaleY: 0.3 }
  const hasScreens = screens.length > 0
  const landing = (order) => ({
    initial: shouldReduceMotion ? false : JELLY_HIDDEN,
    animate: JELLY_SHOWN,
    transition: jellyTransition(CONTENT_DELAYS_S[order]),
  })

  useModalDialog({
    dialogRef,
    initialFocusRef: closeButtonRef,
    onKey: (key) => key === 'Escape' && onClose(),
  })

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6">
      {/* A veil of page colour quietens the page, so the glass itself can stay clear. */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={HIDDEN}
        animate={{ opacity: 1 }}
        exit={HIDDEN}
        transition={shouldReduceMotion ? INSTANT : FADE_IN}
        className="absolute inset-0 bg-paper/91 dark:bg-canvas/91"
      />

      <LiquidGlass
        as={motion.div}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        {...LENS}
        refract={hasLanded}
        onAnimationComplete={() => setHasLanded(true)}
        initial={shouldReduceMotion ? HIDDEN : droplet}
        animate={shouldReduceMotion ? { opacity: 1 } : SHOWN}
        exit={shouldReduceMotion ? HIDDEN : { ...droplet, transition: RETRACT }}
        transition={shouldReduceMotion ? INSTANT : ENTER}
        className={cn(
          'flex max-h-full w-full flex-col text-ink dark:text-white',
          PREVIEW_GLASS_CLASS,
          hasScreens ? 'max-w-4xl' : 'max-w-xl',
        )}
      >
        <motion.header {...landing(0)} className="flex items-center gap-3 px-5 pt-5 pb-3 sm:px-8 sm:pt-7">
          {icon && <img src={icon} alt="" className="size-12 shrink-0 rounded-xl" />}
          <h2 id={titleId} className="min-w-0 flex-1 text-2xl leading-tight font-bold sm:text-3xl">
            {title}
          </h2>
          <Button
            ref={closeButtonRef}
            variant="icon"
            size="icon"
            onClick={onClose}
            aria-label="Close"
            className="size-11 shrink-0 bg-white/50 hover:bg-white/80 dark:bg-white/12 dark:hover:bg-white/22"
          >
            <X aria-hidden="true" size={20} />
          </Button>
        </motion.header>

        <div
          className={cn(
            'grid min-h-0 grid-cols-1 gap-6 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pt-2 pb-6 sm:px-8 sm:pb-8',
            hasScreens && 'md:grid-cols-[21rem_minmax(0,1fr)] md:gap-10',
          )}
        >
          {hasScreens && (
            <motion.div {...landing(1)} className="min-w-0">
              <ScreenCarousel screens={screens} label={`${title} screens`} />
            </motion.div>
          )}

          <motion.div {...landing(2)} className="grid min-w-0 content-start gap-5 md:pt-3">
            <div>
              <p className="leading-relaxed">{description}</p>
              {technologies.length > 0 && <TechChips ids={technologies} label="Technologies used" className="mt-4" />}
            </div>
            <div>
              <BulletList items={points} className="space-y-2.5 text-sm leading-relaxed" />
              {note && <p className="mt-4 text-sm text-ink-muted dark:text-gray-200">{note}</p>}
              {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
            </div>
          </motion.div>
        </div>
      </LiquidGlass>
    </div>
  )
}
