import { useMotionValueEvent } from 'framer-motion'
import { useEffect } from 'react'
import { useIntro } from '../../intro/useIntro'
import { useAstronautStage } from '../astronaut/useAstronautStage'
import { PAPER_PLANE } from './cursorSpecs'
import PaperPlaneArt from './PaperPlaneArt'

const PIN = [16, 16]
const LOOP_EVERY_MS = 6500
const STAGE = { character: 'plane', width: 72, height: 72, viewHeight: 1.75, pin: PIN }

/**
 * The light-mode cursor: a 3D folded paper plane, its nose pinned to the hotspot. It banks into
 * turns, flutters over clickable things and rolls when pressed. The drawn plane stands in on the
 * loading screen, while 3D loads, and where WebGL is unavailable.
 *
 * @param {{ isHovering: boolean, isPressed: boolean, isGrabbing: boolean, isIdle: boolean, isVisible: boolean,
 *   shouldReduceMotion: boolean,
 *   flightX: import('framer-motion').MotionValue<number>,
 *   flightY: import('framer-motion').MotionValue<number> }} props flight is -1 to 1 each way, y up
 */
export default function CursorPlane({
  isHovering,
  isPressed,
  isGrabbing,
  isIdle,
  isVisible,
  shouldReduceMotion,
  flightX,
  flightY,
}) {
  const { hasEntered } = useIntro()
  const { hostRef, stage } = useAstronautStage(STAGE, hasEntered)
  const isActive = isHovering || isPressed

  useEffect(() => stage?.setActive(isActive, isGrabbing), [stage, isActive, isGrabbing])
  useEffect(() => stage?.setRunning(isVisible), [stage, isVisible])
  useEffect(() => {
    if (isPressed && !isGrabbing) stage?.roll()
  }, [stage, isPressed, isGrabbing])
  // Left alone, it rolls over now and then.
  useEffect(() => {
    if (!stage || !isIdle) return undefined
    stage.roll()
    const timer = setInterval(stage.roll, LOOP_EVERY_MS)
    return () => clearInterval(timer)
  }, [stage, isIdle])
  const steer = () => stage?.fly(flightX.get(), flightY.get())
  useMotionValueEvent(flightX, 'change', steer)
  useMotionValueEvent(flightY, 'change', steer)

  return (
    <div className="relative" style={{ width: PAPER_PLANE.size, height: PAPER_PLANE.size }}>
      {!stage && (
        <PaperPlaneArt isHovering={isHovering} isPressed={isPressed} shouldReduceMotion={shouldReduceMotion} />
      )}
      <div
        ref={hostRef}
        className="absolute"
        style={{ left: PAPER_PLANE.hotspot[0] - PIN[0], top: PAPER_PLANE.hotspot[1] - PIN[1] }}
      />
    </div>
  )
}
