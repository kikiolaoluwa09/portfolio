import { motion, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useIntro } from '../../intro/useIntro'
import { useTheme } from '../../theme/useTheme'
import AstronautArt from '../cursor/AstronautArt'
import PilotArt from './PilotArt'
import { useAstronautStage } from './useAstronautStage'
import { useCompanionLife } from './useCompanionLife'

// `viewHeight` leaves room around the figure for cartwheels and jet hops.
const PHONE = { width: 112, height: 112, viewHeight: 5.2, fps: 30 }
const TABLET = { width: 152, height: 152, viewHeight: 5.2, fps: 30 }
// Fixed objects, because a new one would rebuild the stage.
const STAGES = {
  astronaut: { phone: { ...PHONE, character: 'astronaut' }, tablet: { ...TABLET, character: 'astronaut' } },
  pilot: { phone: { ...PHONE, character: 'pilot' }, tablet: { ...TABLET, character: 'pilot' } },
}
const TABLET_QUERY = '(min-width: 48rem)'

const DRIFT_SPRING = { stiffness: 70, damping: 13 }
const ARRIVAL_SPRING = { type: 'spring', stiffness: 60, damping: 12, delay: 0.2 }

/**
 * The companion on touch devices, where there is no cursor: an astronaut in dark mode, a
 * paper-plane pilot in light mode. It floats in the bottom-right corner, does tricks, and reaches
 * for icons that scroll past (`useCompanionLife`).
 * Purely decorative, so it is hidden from assistive tech and never catches a tap.
 */
export default function AstronautCompanion() {
  const isFinePointer = useFinePointer()
  const { hasEntered } = useIntro()
  const { isDark } = useTheme()
  const character = isDark ? 'astronaut' : 'pilot'
  // The key makes the other character fly in afresh when the theme changes.
  return !isFinePointer && hasEntered ? <Companion key={character} character={character} /> : null
}

function Companion({ character }) {
  const [size] = useState(() => STAGES[character][window.matchMedia(TABLET_QUERY).matches ? 'tablet' : 'phone'])
  const boxRef = useRef(null)
  const x = useSpring(0, DRIFT_SPRING)
  const y = useSpring(0, DRIFT_SPRING)
  const { hostRef, stage, hasFailed, isStill } = useAstronautStage(size, true)
  useCompanionLife({ boxRef, stage, isStill, x, y })

  return (
    <motion.div
      ref={boxRef}
      aria-hidden="true"
      style={{ x, y, width: size.width, height: size.height }}
      className="pointer-events-none fixed right-0 bottom-1 z-40 md:right-3 md:bottom-3"
    >
      {/* Flies in from below once it is ready. */}
      <motion.div
        initial={false}
        animate={{ y: stage || hasFailed ? 0 : size.height * 1.5 }}
        transition={isStill ? { duration: 0 } : ARRIVAL_SPRING}
        className="size-full"
      >
        {/* A painted glow, not a drop-shadow filter: that would be redone for every 3D frame. */}
        <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgb(51_65_85/0.22),transparent)] dark:hidden" />
        <div ref={hostRef} className="relative" />
        {hasFailed && (
          <div className="absolute right-4 bottom-4 origin-bottom-right scale-125">
            {character === 'pilot' ? <PilotArt /> : <AstronautArt isHovering={false} isPressed={false} />}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
