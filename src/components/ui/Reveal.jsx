import { motion, useReducedMotion } from 'framer-motion'
import { JELLY_HIDDEN, JELLY_SHOWN, jellyTransition } from '../../lib/jelly'

const components = {
  div: motion.div,
  article: motion.article,
}

// Squash and stretch pivot on the bottom edge, so content lands rather than inflates.
const ORIGIN = { transformOrigin: '50% 100%' }

/**
 * Brings its content into view once with a gel-like landing (see `lib/jelly.js`).
 * Reduced motion shows it immediately.
 */
export default function Reveal({ as = 'div', delay = 0, amount = 0.2, style, children, ...props }) {
  const shouldReduceMotion = useReducedMotion()
  const Component = components[as]

  return (
    <Component
      initial={shouldReduceMotion ? false : JELLY_HIDDEN}
      whileInView={JELLY_SHOWN}
      transition={shouldReduceMotion ? { duration: 0 } : jellyTransition(delay)}
      viewport={{ once: true, amount }}
      style={{ ...ORIGIN, ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}
