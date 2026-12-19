import { motion } from 'framer-motion'
import { PAPER_PLANE } from './cursorSpecs'

/** Folded paper plane with its nose (the hotspot) pointing up-left. */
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
      className="drop-shadow-[0_3px_4px_rgba(17,24,39,0.18)]"
    >
      <path d="M2 2 L29 12 L14 14 Z" fill="#ffffff" stroke="#1f2937" />
      <path d="M2 2 L14 14 L12 29 Z" fill="#f3f4f6" stroke="#1f2937" />
      <path d="M14 14 L18.5 18.5" fill="none" stroke="#1f2937" />
      <motion.path
        d="M5 5 L11 7.2"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.5"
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
