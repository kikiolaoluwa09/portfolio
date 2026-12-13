import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { site } from '../../config/site'
import { useAssetPreloader } from '../../hooks/useAssetPreloader'
import { useIntro } from '../../intro/useIntro'
import { useTheme } from '../../theme/useTheme'
import Button from '../ui/Button'
import { Destination, PaperPlane } from './PaperPlane'
import ProgressTrack from './ProgressTrack'
import { Planet, Rocket } from './Rocket'
import { useFlightPath } from './useFlightPath'

// Status line by progress threshold; the last entry shows only once complete.
const STATUS_LINES = {
  space: ['Fueling the rocket…', 'Running pre-flight checks…', 'Entering orbit…', 'All systems go'],
  paper: ['Folding the paper plane…', 'Waiting for a good breeze…', 'Gliding in…', 'Ready for take-off'],
}
const STATUS_THRESHOLDS = [0, 0.35, 0.75]

const PROGRESS_SPRING = { stiffness: 70, damping: 22, restDelta: 0.0005 }

// The vehicle's own exit (launch / fly-away) plays first; the screen fades after it.
const screenVariants = {
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { delay: 0.5, duration: 0.4, ease: 'easeIn' } },
}

function statusText(lines, progress, isComplete) {
  if (isComplete) return lines[lines.length - 1]
  const step = STATUS_THRESHOLDS.findLastIndex((threshold) => progress >= threshold)
  return lines[Math.max(step, 0)]
}

/**
 * Full-screen intro over the site's own background. Tracks real loading
 * progress and offers Continue once everything is ready.
 * Render it inside AnimatePresence so its exit choreography can play.
 */
export default function LoadingScreen() {
  const { isDark } = useTheme()
  const { enter } = useIntro()
  const shouldReduceMotion = useReducedMotion()
  const { progress, isComplete } = useAssetPreloader()
  const continueRef = useRef(null)

  const tone = isDark ? 'space' : 'paper'
  const canContinue = isComplete
  // A short glide while loading; once complete it settles, ready to launch.
  const flight = useFlightPath({ enabled: !shouldReduceMotion, active: !isComplete })
  const smoothProgress = useSpring(0, PROGRESS_SPRING)
  const percentLabel = useTransform(smoothProgress, (value) => `${Math.round(value * 100)}%`)

  useEffect(() => {
    if (shouldReduceMotion) smoothProgress.jump(progress)
    else smoothProgress.set(progress)
  }, [progress, shouldReduceMotion, smoothProgress])

  useEffect(() => {
    if (canContinue) continueRef.current?.focus({ preventScroll: true })
  }, [canContinue])

  return (
    <motion.div
      variants={screenVariants}
      initial={false}
      animate="visible"
      exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : 'exit'}
      className="fixed inset-0 z-150 flex items-center justify-center px-6"
    >
      {/* The track is centred exactly like the boot loader in index.html; everything else hangs off it. */}
      <div className="relative w-[min(28rem,80vw)]">
        {/* Extra space above/below the bar leaves room for the gentle glides. */}
        <p className="absolute inset-x-0 bottom-full mb-24 text-center font-heading text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
          {site.brand}
        </p>

        <ProgressTrack
          progress={smoothProgress}
          value={Math.round(progress * 100)}
          tone={tone}
          vehicle={isDark ? <Rocket /> : <PaperPlane />}
          destination={isDark ? <Planet /> : <Destination />}
          flight={flight}
        />

        <div className="absolute inset-x-0 top-full mt-14 flex flex-col items-center gap-6">
          <div className="flex w-full items-baseline justify-between gap-4 text-gray-600 dark:text-gray-300">
            <p aria-live="polite" className="font-hand text-base sm:text-lg">
              {statusText(STATUS_LINES[tone], progress, isComplete)}
            </p>
            <motion.span aria-hidden="true" className="text-sm tabular-nums">
              {percentLabel}
            </motion.span>
          </div>

          <AnimatePresence>
            {canContinue && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: 'easeOut' }}
                className="flex flex-col items-center gap-3 text-center"
              >
                <Button
                  ref={continueRef}
                  variant="surface"
                  onClick={enter}
                  className="group px-7 font-semibold text-gray-900 dark:text-white"
                >
                  Continue
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
