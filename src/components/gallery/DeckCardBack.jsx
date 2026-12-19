import { motion, useTransform } from 'framer-motion'
import { site } from '../../config/site'

const EDGE_ON_DEG = 90

/**
 * Back of a snapshot card, like a playing card's: white border, lattice and a monogram. It lies
 * over the photo and appears as the card passes edge-on, when neither side can be seen. Mirrored,
 * because the turned layer it sits on is.
 *
 * @param {{ flip: import('framer-motion').MotionValue<number> }} props how far the card has turned, in degrees
 */
export default function DeckCardBack({ flip }) {
  const opacity = useTransform(flip, (angle) => (angle > EDGE_ON_DEG ? 1 : 0))

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, scaleX: -1 }}
      className="absolute inset-0 rounded-2xl border-2 border-white/90 bg-white p-1.5 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.5)] sm:p-2 dark:border-zinc-300"
    >
      <div className="card-back-lattice flex size-full items-center justify-center rounded-[0.6rem] bg-accent ring-1 ring-white/50 ring-inset dark:bg-[#1e2a4a]">
        <span className="flex size-12 items-center justify-center rounded-full border-2 border-white/80 bg-accent font-heading text-xl font-bold text-white sm:size-16 sm:text-3xl dark:bg-[#1e2a4a]">
          {site.brand.charAt(0)}
        </span>
      </div>
    </motion.div>
  )
}
