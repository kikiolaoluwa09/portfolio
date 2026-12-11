import { motion, useTransform } from 'framer-motion'
import { cn } from '../../lib/cn'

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

/**
 * Horizontal progress bar with a vehicle riding the leading edge.
 * Animation is transform-only: the fill scales, and the vehicle's carrier
 * (full track width) translates by `progress * 100%` of itself.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, value: number,
 *   tone: 'space' | 'paper', vehicle: React.ReactNode, destination?: React.ReactNode }} props
 */
export default function ProgressTrack({ progress, value, tone, vehicle, destination }) {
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
      <div aria-hidden="true" className={cn('absolute inset-x-0 top-1/2 -translate-y-1/2', styles.track)} />
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={cn('absolute inset-x-0 top-1/2 origin-left -translate-y-1/2', styles.fill)}
      />

      {destination && (
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-0 translate-x-[calc(100%+0.75rem)] -translate-y-1/2"
        >
          {destination}
        </div>
      )}

      <motion.div aria-hidden="true" style={{ x: carrierX }} className="pointer-events-none absolute inset-0">
        <div className={cn('absolute left-0', styles.vehicle)}>{vehicle}</div>
      </motion.div>
    </div>
  )
}
