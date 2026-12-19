import { useReducedMotion } from 'framer-motion'
import { popListVariants } from '../lib/jelly'

/**
 * Props that bubble content in once when it scrolls into view. By default they go on a list
 * whose items are motion elements with `variants={popVariants}`, which then pop one after
 * another from a single observer. Pass `popVariants` to pop one element by itself. Reduced
 * motion returns no props, so everything is simply there.
 */
export function usePopReveal(variants = popListVariants) {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return {}
  return { variants, initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.3 } }
}
