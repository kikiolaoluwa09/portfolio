import { useEffect, useEffectEvent, useRef } from 'react'
import { installSteps, installTiles } from '../../data/install'
import { createPhoneMotion } from './phoneMotion'
import { createStarName } from './starName'
import { FINALE, MIN_BUILD_S, smooth, span } from './timeline'

// A busy moment (a photo decoding) slows the show for a frame instead of making it jump.
const MAX_FRAME_S = 1 / 30
// The site wakes behind the finished name, while nothing moves: its first paint can take a few
// frames, which would show as a stutter once the camera sets off.
const REVEAL_AT_S = FINALE.form[1] + 0.02
const SKIP_S = 0.35

const steps = installSteps.map(({ until }, i) => ({ from: i ? installSteps[i - 1].until : 0, until }))
const tileSteps = installTiles.map(({ step }) => installSteps.findIndex(({ id }) => id === step))

/**
 * Runs the whole intro from one animation loop: the phone is built with loading, then bursts into
 * "Kuks", and the camera flies through the name into the site.
 *
 * @param {{ isDark: boolean, isEnabled: boolean, progress: number, onProgress: (percent: number,
 *   landed: number) => void, onCue: (cue: 'land' | 'installed' | 'burst' | 'fly', index?: number) => void,
 *   onReveal: () => void, onDone: () => void }} options `progress` reaches 1 only when all is ready.
 *   `onReveal` is when the site should wake, still covered; `onDone`, when the loader can be removed
 * @returns refs for the elements it moves, and `skip`
 */
export function useInstallShow({ isDark, isEnabled, progress, onProgress, onCue, onReveal, onDone }) {
  const rootRef = useRef(null)
  const backdropRef = useRef(null)
  const copyRef = useRef(null)
  const controlsRef = useRef(null)
  const canvasRef = useRef(null)
  const sceneRef = useRef(null)
  const rigRef = useRef(null)
  const screenRef = useRef(null)
  const progressRef = useRef(0)
  const isSkippingRef = useRef(false)

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  const report = useEffectEvent((percent, landed) => onProgress(percent, landed))
  const cue = useEffectEvent((name, index) => onCue(name, index))
  const reveal = useEffectEvent(() => onReveal())
  const finish = useEffectEvent(() => onDone())

  useEffect(() => {
    if (!isEnabled) return undefined
    const root = rootRef.current
    const canvas = canvasRef.current
    const rig = rigRef.current
    const phone = createPhoneMotion(
      {
        scene: sceneRef.current,
        rig,
        layers: [...rig.querySelectorAll('[data-layer]')],
        posts: [...rig.querySelectorAll('[data-post]')],
        screen: screenRef.current,
        tiles: [...sceneRef.current.querySelectorAll('[data-tile]')],
      },
      steps,
      tileSteps,
    )
    const stars = createStarName(canvas, isDark)

    let frame = 0
    let last = 0
    let time = 0
    let build = 0
    let finale = -1
    let skipped = -1
    let landed = 0
    let percent = -1
    let hasRevealed = false
    let isPhoneGone = false
    const played = new Set()

    const playOnce = (name) => {
      if (played.has(name)) return
      played.add(name)
      cue(name)
    }
    const revealOnce = () => {
      if (hasRevealed) return
      hasRevealed = true
      root.inert = true
      reveal()
    }

    function advance(dt) {
      if (finale >= 0) {
        finale += dt
        return
      }
      build = Math.min(progressRef.current, build + dt / MIN_BUILD_S)
      if (build >= 1) {
        finale = 0
        // The particles leave the phone in front of it; until now the sky was behind.
        canvas.style.zIndex = 10
      }
    }

    function announce() {
      const nextPercent = Math.floor(build * 100)
      const nextLanded = steps.filter(({ until }) => build >= until).length
      for (let i = landed; i < nextLanded; i++) cue('land', i)
      if (nextPercent !== percent || nextLanded !== landed) report(nextPercent, nextLanded)
      percent = nextPercent
      landed = nextLanded
      if (finale >= 0.15) playOnce('installed')
      if (finale >= FINALE.form[0]) playOnce('burst')
      if (finale >= FINALE.fly[0]) playOnce('fly')
    }

    const render = (now) => {
      frame = 0
      const dt = last ? Math.min((now - last) / 1000, MAX_FRAME_S) : 0
      last = now
      time += dt

      if (isSkippingRef.current) {
        skipped = skipped < 0 ? 0 : skipped + dt
        revealOnce()
        root.style.opacity = 1 - span(skipped, 0, SKIP_S)
        if (skipped >= SKIP_S) finish()
        else frame = requestAnimationFrame(render)
        return
      }

      advance(dt)
      announce()
      if (!isPhoneGone) phone.draw(build, finale, time)
      isPhoneGone = finale >= FINALE.dissolve[1]
      stars.draw(finale, time, phone.size)
      if (finale >= 0) {
        copyRef.current.style.opacity = 1 - span(finale, 0.25, 0.7)
        const flight = span(finale, ...FINALE.fly)
        // Gone before the navbar arrives under them.
        controlsRef.current.style.opacity = 1 - span(flight, 0, 0.3)
        backdropRef.current.style.opacity = 1 - smooth(span(flight, 0.12, 0.75))
      }
      if (finale >= REVEAL_AT_S) revealOnce()
      if (finale >= FINALE.fly[1]) finish()
      else frame = requestAnimationFrame(render)
    }

    const resize = () => {
      phone.resize()
      stars.resize()
    }
    // Time in a hidden tab shouldn't count.
    const handleVisibility = () => {
      last = 0
    }
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [isDark, isEnabled])

  const skip = () => {
    isSkippingRef.current = true
  }

  return { rootRef, backdropRef, copyRef, controlsRef, canvasRef, sceneRef, rigRef, screenRef, skip }
}
