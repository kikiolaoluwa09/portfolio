import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../config/site'
import { useAssetPreloader } from '../../hooks/useAssetPreloader'
import { useIntro } from '../../intro/useIntro'
import { JELLY_HIDDEN, JELLY_SHOWN, jellyTransition } from '../../lib/jelly'
import Button from '../ui/Button'
import CornerArrow from './CornerArrow'
import LaunchScene from './LaunchScene'
import LoadingWords from './LoadingWords'

// Status line by progress threshold; the last entry shows only once complete.
const STATUS_LINES = ['Fuelling up…', 'Developing the photos…', 'Starting the engines…', 'Ready for take-off']
const STATUS_THRESHOLDS = [0, 0.3, 0.65]

const PROGRESS_SPRING = { stiffness: 70, damping: 22, restDelta: 0.0005 }

// The shuttle (or plane) and the arrow take off first, then the whole screen lifts after them like a curtain.
const curtainVariants = {
  visible: { y: '0%' },
  exit: { y: '-100%', transition: { delay: 0.6, duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
}

function statusText(progress, isComplete) {
  if (isComplete) return STATUS_LINES[STATUS_LINES.length - 1]
  return STATUS_LINES[Math.max(STATUS_THRESHOLDS.findLastIndex((threshold) => progress >= threshold), 0)]
}

/**
 * Full-screen intro: a bold percentage, an arrow that draws itself and giant words whose letters
 * light up, over a launch: a space shuttle in dark mode, a plane on its runway in light mode.
 * It tracks real loading progress, and once everything is ready offers Continue, which takes off. Render it inside AnimatePresence so its exit can play.
 */
export default function LoadingScreen() {
  const { enter } = useIntro()
  const shouldReduceMotion = useReducedMotion()
  const { progress, isComplete } = useAssetPreloader()
  const continueRef = useRef(null)

  const smoothProgress = useSpring(0, PROGRESS_SPRING)
  const percentLabel = useTransform(smoothProgress, (value) => `${Math.round(value * 100)}%`)
  // The words follow the same eased value as the number. Whole percents keep re-renders few.
  const [shownPercent, setShownPercent] = useState(0)
  useMotionValueEvent(smoothProgress, 'change', (value) => setShownPercent(Math.round(value * 100)))

  useEffect(() => {
    if (shouldReduceMotion) smoothProgress.jump(progress)
    else smoothProgress.set(progress)
  }, [progress, shouldReduceMotion, smoothProgress])

  useEffect(() => {
    if (isComplete) continueRef.current?.focus({ preventScroll: true })
  }, [isComplete])

  return (
    <motion.div
      variants={curtainVariants}
      initial={false}
      animate="visible"
      exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : 'exit'}
      className="fixed inset-0 z-150 flex flex-col justify-between gap-6 overflow-hidden bg-paper p-4 text-ink pattern-dots sm:p-8 dark:bg-canvas dark:bg-none dark:text-loader-lit"
    >
      <LaunchScene progress={smoothProgress} isComplete={isComplete} />

      <div className="relative flex items-start justify-between gap-4">
        <div
          role="progressbar"
          aria-label={`Loading ${site.brand}'s site`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <motion.span
            aria-hidden="true"
            className="block text-[min(17vw,18svh,9rem)] leading-[0.8] font-black tracking-tighter tabular-nums"
          >
            {percentLabel}
          </motion.span>
        </div>
        <CornerArrow progress={smoothProgress} isComplete={isComplete} />
      </div>

      <div className="relative flex flex-col-reverse gap-5 sm:gap-8 xl:flex-row xl:items-end xl:justify-between">
        <LoadingWords progress={shownPercent / 100} isComplete={isComplete && shownPercent === 100} />

        {/* The button's space is reserved, so the words don't move when it arrives. */}
        <div className="flex min-h-12 items-center justify-between gap-4 xl:flex-col xl:items-end">
          <p aria-live="polite" className="font-hand text-base text-ink-muted sm:text-xl dark:text-gray-300">
            {statusText(progress, isComplete)}
          </p>
          <div className="min-h-12">
            <AnimatePresence>
              {isComplete && (
                <motion.div
                  initial={shouldReduceMotion ? false : JELLY_HIDDEN}
                  animate={JELLY_SHOWN}
                  transition={shouldReduceMotion ? { duration: 0 } : jellyTransition()}
                  className="origin-bottom"
                >
                  <Button
                    ref={continueRef}
                    onClick={enter}
                    className="min-h-12 items-center px-7 font-semibold"
                    icon={<ArrowUpRight aria-hidden="true" size={18} className="text-signal" />}
                  >
                    Continue
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
