import { motion, useReducedMotion } from 'framer-motion'

const components = {
  div: motion.div,
  article: motion.article,
}

/** Fades and lifts its content into view once. Respects reduced-motion settings. */
export default function Reveal({ as = 'div', delay = 0, amount = 0.2, children, ...props }) {
  const shouldReduceMotion = useReducedMotion()
  const Component = components[as]

  return (
    <Component
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, delay, ease: 'easeOut' }}
      viewport={{ once: true, amount }}
      {...props}
    >
      {children}
    </Component>
  )
}
