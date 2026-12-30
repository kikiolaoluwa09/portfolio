import { useReducedMotion } from 'framer-motion'
import { useEffect, useEffectEvent, useState } from 'react'
import { site } from '../../config/site'
import { useAssetPreloader } from '../../hooks/useAssetPreloader'
import { useIntro } from '../../intro/useIntro'
import { playCue } from '../../lib/sound'
import { useTheme } from '../../theme/useTheme'
import Button from '../ui/Button'
import SoundToggle from '../ui/SoundToggle'
import IconRing from './IconRing'
import InstallCopy from './InstallCopy'
import PhoneRig from './PhoneRig'
import { useInstallShow } from './useInstallShow'

// Layers land on rising notes.
const LAND_PITCHES = [-5, -3, 0, 2, 7]

/**
 * Full-screen intro. "Installing Kuks": a phone is built from fonts, photos, the stack and past work
 * as the site really loads, then bursts into particles that write "Kuks", and the camera flies
 * through the name into the site. Reduced motion shows only the text and progress.
 *
 * @param {{ onDone: () => void }} props called when it can be removed
 */
export default function LoadingScreen({ onDone }) {
  const { enter } = useIntro()
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const { progress, isComplete } = useAssetPreloader()
  const [shown, setShown] = useState({ percent: 0, landed: 0 })

  const show = useInstallShow({
    isDark,
    isEnabled: !shouldReduceMotion,
    progress: isComplete ? 1 : progress,
    onProgress: (percent, landed) => setShown({ percent, landed }),
    onCue: (name, index) => playCue(name, { pitch: name === 'land' ? LAND_PITCHES[index] : 0 }),
    onReveal: enter,
    onDone,
  })

  const enterAtOnce = useEffectEvent(() => {
    enter()
    onDone()
  })
  useEffect(() => {
    if (shouldReduceMotion && isComplete) enterAtOnce()
  }, [shouldReduceMotion, isComplete])

  const handleSkip = () => {
    if (shouldReduceMotion) enterAtOnce()
    else show.skip()
  }

  return (
    <div ref={show.rootRef} className="fixed inset-0 z-150 overflow-hidden text-ink dark:text-white">
      <div ref={show.backdropRef} className="absolute inset-0 bg-paper pattern-dots will-change-[opacity] dark:bg-canvas dark:bg-none" />

      {!shouldReduceMotion && (
        <>
          <canvas ref={show.canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
          <div
            ref={show.sceneRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-14 flex h-[42svh] items-center justify-center perspective-[1500px] md:inset-y-0 md:left-1/2 md:h-full"
          >
            <PhoneRig ref={show.rigRef} screenRef={show.screenRef} />
            <IconRing />
          </div>
        </>
      )}

      <InstallCopy
        ref={show.copyRef}
        label={`Loading ${site.brand}'s site`}
        percent={shouldReduceMotion ? Math.round(progress * 100) : shown.percent}
        landed={shown.landed}
        hasSteps={!shouldReduceMotion}
      />

      <div ref={show.controlsRef} className="pointer-events-none absolute inset-0 z-20 *:pointer-events-auto">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
          <SoundToggle className="border border-line bg-mist dark:border-transparent dark:bg-surface" />
        </div>
        <div className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6">
          <Button onClick={handleSkip} className="pointer-coarse:min-h-11">
            Skip
          </Button>
        </div>
      </div>
    </div>
  )
}
