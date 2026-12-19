import { useMotionValueEvent } from 'framer-motion'
import { useEffect } from 'react'
import { useIntro } from '../../intro/useIntro'
import { CURSOR_POSES } from '../astronaut/poses'
import { useAstronautStage } from '../astronaut/useAstronautStage'
import AstronautArt from './AstronautArt'
import { ASTRONAUT, MAX_TILT_DEG } from './cursorSpecs'

// The canvas pixel the 3D fingertip is pinned to, and the canvas it needs around it.
const PIN = [9, 9]
const STAGE = { width: 78, height: 78, viewHeight: 4.6, pin: PIN, pose: CURSOR_POSES.idle }

/**
 * The dark-mode cursor: the 3D astronaut with its fingertip pinned to the hotspot. The drawn
 * version stands in on the loading screen, while 3D loads, and where WebGL is unavailable.
 *
 * @param {{ isHovering: boolean, isPressed: boolean, isVisible: boolean,
 *   tilt: import('framer-motion').MotionValue<number> }} props
 */
export default function CursorAstronaut({ isHovering, isPressed, isVisible, tilt }) {
  const { hasEntered } = useIntro()
  const { hostRef, stage } = useAstronautStage(STAGE, hasEntered)
  const pose = isPressed ? CURSOR_POSES.press : isHovering ? CURSOR_POSES.hover : CURSOR_POSES.idle

  useEffect(() => stage?.setPose(pose), [stage, pose])
  useEffect(() => stage?.setRunning(isVisible), [stage, isVisible])
  // It turns to face the way it is flying.
  useMotionValueEvent(tilt, 'change', (value) => stage?.look(value / MAX_TILT_DEG, 0))

  return (
    <div className="relative" style={{ width: ASTRONAUT.size, height: ASTRONAUT.size }}>
      {!stage && <AstronautArt isHovering={isHovering} isPressed={isPressed} />}
      <div
        ref={hostRef}
        className="absolute drop-shadow-[0_2px_5px_rgb(0_0_0/0.5)]"
        style={{ left: ASTRONAUT.hotspot[0] - PIN[0], top: ASTRONAUT.hotspot[1] - PIN[1] }}
      />
    </div>
  )
}
