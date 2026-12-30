import { useMotionValueEvent } from 'framer-motion'
import { useEffect } from 'react'
import { useIntro } from '../../intro/useIntro'
import { CURSOR_IDLE_TRICKS, CURSOR_POSES } from '../astronaut/poses'
import { useAstronautStage } from '../astronaut/useAstronautStage'
import AstronautArt from './AstronautArt'
import { ASTRONAUT } from './cursorSpecs'

// The canvas pixel the 3D fingertip is pinned to, and the canvas it needs around it.
const PIN = [21, 13]
const TRICK_EVERY_MS = 6500
const STAGE = { width: 104, height: 96, viewHeight: 4.6, pin: PIN, pose: CURSOR_POSES.idle }

/**
 * The dark-mode cursor: the 3D astronaut with its fingertip pinned to the hotspot. The drawn
 * version stands in on the loading screen, while 3D loads, and where WebGL is unavailable.
 *
 * @param {{ isHovering: boolean, isPressed: boolean, isGrabbing: boolean, isIdle: boolean, isVisible: boolean,
 *   flightX: import('framer-motion').MotionValue<number>,
 *   flightY: import('framer-motion').MotionValue<number> }} props flight is -1 to 1 each way, y up
 */
export default function CursorAstronaut({
  isHovering,
  isPressed,
  isGrabbing,
  isIdle,
  isVisible,
  flightX,
  flightY,
}) {
  const { hasEntered } = useIntro()
  const { hostRef, stage } = useAstronautStage(STAGE, hasEntered)
  const pose = CURSOR_POSES[isGrabbing ? 'grab' : isPressed ? 'press' : isHovering ? 'hover' : 'idle']

  useEffect(() => stage?.setPose(pose), [stage, pose])
  useEffect(() => stage?.setRunning(isVisible), [stage, isVisible])
  // Left alone, it waves, looks around or gives a thumbs-up now and then.
  useEffect(() => {
    if (!stage || !isIdle) return undefined
    let next = 0
    const perform = () => {
      stage.play(CURSOR_IDLE_TRICKS[next % CURSOR_IDLE_TRICKS.length])
      next += 1
    }
    perform()
    const timer = setInterval(perform, TRICK_EVERY_MS)
    return () => clearInterval(timer)
  }, [stage, isIdle])
  // It looks where it is going and leans into it.
  const steer = () => {
    stage?.look(flightX.get(), flightY.get())
    stage?.fly(flightX.get(), flightY.get())
  }
  useMotionValueEvent(flightX, 'change', steer)
  useMotionValueEvent(flightY, 'change', steer)

  return (
    <div className="relative" style={{ width: ASTRONAUT.size, height: ASTRONAUT.size }}>
      {!stage && <AstronautArt isHovering={isHovering} isPressed={isPressed} />}
      <div
        ref={hostRef}
        className="absolute"
        style={{ left: ASTRONAUT.hotspot[0] - PIN[0], top: ASTRONAUT.hotspot[1] - PIN[1] }}
      />
    </div>
  )
}
