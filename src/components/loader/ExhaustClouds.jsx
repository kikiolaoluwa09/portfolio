import { motion, useReducedMotion, useTransform } from 'framer-motion'

// Back row first: dark and wide, then warmer and smaller toward the flame. Position and size are
// in % of the launch pad's box.
const PUFFS = [
  { x: 2, y: 22, size: 34, tone: 'bg-[#5b2b3d]' },
  { x: 98, y: 22, size: 36, tone: 'bg-[#5b2b3d]' },
  { x: 18, y: 34, size: 38, tone: 'bg-[#8c3b34]' },
  { x: 82, y: 32, size: 38, tone: 'bg-[#8c3b34]' },
  { x: -10, y: 52, size: 30, tone: 'bg-[#f2b48a]' },
  { x: 110, y: 52, size: 32, tone: 'bg-[#f2b48a]' },
  { x: 34, y: 46, size: 36, tone: 'bg-[#d95a36]' },
  { x: 66, y: 46, size: 36, tone: 'bg-[#d95a36]' },
  { x: 50, y: 58, size: 34, tone: 'bg-[#ff9a56]' },
  { x: 14, y: 64, size: 28, tone: 'bg-[#f9cfa8]' },
  { x: 86, y: 64, size: 28, tone: 'bg-[#f9cfa8]' },
]
const BILLOW_STAGGER_S = 0.23

// Receives the LoadingScreen's "visible" / "exit" variant labels by propagation.
const surgeVariants = {
  visible: { scale: 1 },
  exit: { scale: 1.9, transition: { duration: 0.7, ease: [0.2, 0.7, 0.3, 1] } },
}

/**
 * Smoke round the pad: a wisp at first, it billows up as loading nears the end and surges out at
 * launch. Plain circles moved by `transform`, so the compositor does all the work.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number> }} props
 */
export default function ExhaustClouds({ progress }) {
  const shouldReduceMotion = useReducedMotion()
  const scale = useTransform(progress, [0, 0.6, 1], [0.25, 0.6, 1])

  return (
    <motion.div variants={shouldReduceMotion ? undefined : surgeVariants} className="absolute inset-0 origin-top">
      <motion.div style={{ scale }} className="absolute inset-0 origin-top will-change-transform">
        {PUFFS.map(({ x, y, size, tone }, index) => (
          <span
            key={`${x}-${y}`}
            style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, animationDelay: `${-index * BILLOW_STAGGER_S}s` }}
            className={`absolute -mt-[14%] -ml-[16%] aspect-square rounded-full shadow-[inset_-6px_-8px_0_rgb(30_16_30/0.22),inset_5px_6px_0_rgb(255_255_255/0.22)] motion-safe:animate-billow ${tone}`}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
