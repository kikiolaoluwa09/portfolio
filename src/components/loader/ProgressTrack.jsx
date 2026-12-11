import { Cloud } from 'lucide-react'
import {
  motion,
  useAnimationControls,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import { cn } from '../../lib/cn'

const CLOUDS = [
  { position: 24, direction: -1 },
  { position: 52, direction: 1 },
  { position: 78, direction: -1 },
]

const tones = {
  // Dark: glowing exhaust trail on a faint track
  space: {
    track: 'h-1 rounded-full bg-white/10',
    fill: 'h-1 rounded-full bg-linear-to-r from-indigo-500/0 via-indigo-400/70 to-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.45)]',
    vehicle: 'top-1/2 -translate-x-[85%] -translate-y-1/2',
  },
  // Light: ink line drawn over a dashed pencil guide
  paper: {
    track: 'border-t-2 border-dashed border-gray-300',
    fill: 'h-0.5 rounded-full bg-gray-800',
    vehicle: 'bottom-1 -translate-x-[90%]',
  },
}

function PassingCloud({ progress, position, direction }) {
  const controls = useAnimationControls()
  const hasPassed = useRef(false)
  const shouldReduceMotion = useReducedMotion()

  useMotionValueEvent(progress, 'change', (value) => {
    if (hasPassed.current || value < position / 100) return
    hasPassed.current = true
    controls.start({
      x: direction * 18,
      y: direction * -10,
      opacity: 0,
      scale: 0.75,
      transition: { duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeOut' },
    })
  })

  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      animate={controls}
      style={{ left: `${position}%` }}
      className="pointer-events-none absolute top-1/2 z-1 -translate-x-1/2 -translate-y-1/2"
    >
      <Cloud className="h-5 w-5 fill-white text-gray-400/80" strokeWidth={1.5} />
    </motion.div>
  )
}

/**
 * Horizontal progress bar with a vehicle anchored to the leading edge.
 * Animation is transform-only: the fill scales, and the vehicle's carrier
 * (full track width) translates by `progress * 100%` of itself.
 * The optional `flight` motion values (from useFlightPath) move the vehicle
 * around that anchor; its `zIndex` lets the vehicle pass behind the bar.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, value: number,
 *   tone: 'space' | 'paper', vehicle: React.ReactNode, destination?: React.ReactNode,
 *   flight?: ReturnType<typeof import('./useFlightPath').useFlightPath> }} props
 */
export default function ProgressTrack({ progress, value, tone, vehicle, destination, flight }) {
  const styles = tones[tone]
  const carrierX = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <div
      role="progressbar"
      aria-label="Loading the site"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className="relative h-1 w-full"
    >
      {/* Bar layers sit at z-2: the vehicle flies at z-3 in front, z-1 behind. */}
      <div aria-hidden="true" className={cn('absolute inset-x-0 top-1/2 z-2 -translate-y-1/2', styles.track)} />
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={cn('absolute inset-x-0 top-1/2 z-2 origin-left -translate-y-1/2', styles.fill)}
      />

      {tone === 'paper' &&
        CLOUDS.map((cloud) => (
          <PassingCloud key={cloud.position} progress={progress} {...cloud} />
        ))}

      {destination && (
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-0 translate-x-[calc(100%+0.75rem)] -translate-y-1/2"
        >
          {destination}
        </div>
      )}

      <motion.div
        aria-hidden="true"
        style={{ x: carrierX, zIndex: flight?.zIndex ?? 3 }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <div className={cn('absolute left-0', styles.vehicle)}>
          <motion.div
            className="will-change-transform"
            style={
              flight && {
                x: flight.x,
                y: flight.y,
                rotate: flight.rotate,
                scale: flight.scale,
                opacity: flight.opacity,
              }
            }
          >
            {vehicle}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
