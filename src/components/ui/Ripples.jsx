import { motion } from 'framer-motion'

// Spreads fast then slows, like a ring on water; fades over the same time so it never pops off.
const SPREAD = { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
const START = { scale: 0, opacity: 0.22 }
const END = { scale: 1, opacity: 0 }

/**
 * Renders the ripples from `useRipple`. Clips to its parent's rounded shape and takes the
 * parent's text colour, so it suits every button variant and theme without new colours.
 *
 * @param {{ ripples: { id: number, x: number, y: number, size: number }[], onDone: (id: number) => void }} props
 */
export default function Ripples({ ripples, onDone }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {ripples.map(({ id, x, y, size }) => (
        <motion.span
          key={id}
          className="absolute rounded-full bg-current"
          style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}
          initial={START}
          animate={END}
          transition={SPREAD}
          onAnimationComplete={() => onDone(id)}
        />
      ))}
    </span>
  )
}
