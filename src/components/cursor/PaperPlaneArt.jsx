import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { PAPER_PLANE } from './cursorSpecs'

/**
 * Folded paper plane with its nose (the hotspot) pointing up-left, in the light theme's ink, paper
 * and blue. Its keel fills with blue over something clickable.
 */
export default function PaperPlaneArt({ isHovering, isPressed, shouldReduceMotion }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={PAPER_PLANE.size}
      height={PAPER_PLANE.size}
      aria-hidden="true"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="stroke-ink"
    >
      <path d="M2 2 L12 29 L14 14 Z" className="fill-mist-strong" />
      <path
        d="M2 2 L12 29 L14 14 Z"
        className={cn(
          'fill-accent transition-opacity duration-200 motion-reduce:transition-none',
          isHovering || isPressed ? 'opacity-100' : 'opacity-0',
        )}
      />
      <path d="M2 2 L29 12 L14 14 Z" className="fill-white" />
      <path d="M14 14 L18.5 18.5" fill="none" />
      {/* Pencil shading along the fold */}
      <path d="M11 8 L14.5 12 M15 9 L17.5 11.8 M19 10 L20.6 11.8" fill="none" strokeWidth="0.8" className="stroke-graphite/60" />
      <motion.path
        d="M5 5 L11 7.2"
        fill="none"
        strokeWidth="1.5"
        className="stroke-accent"
        opacity={0}
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: isPressed ? 1 : isHovering ? 0.85 : 0 }
        }
        transition={{ duration: 0.16 }}
      />
    </svg>
  )
}
