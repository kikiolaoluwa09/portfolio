import { motion } from 'framer-motion'
import { liquidPresets, useLiquidHover } from '../../hooks/useLiquidHover'
import { useRipple } from '../../hooks/useRipple'
import { cn } from '../../lib/cn'
import Ripples from './Ripples'

const components = {
  span: motion.span,
  div: motion.div,
  article: motion.article,
}

/**
 * Gives its content the water-like hover and press response from `useLiquidHover`: it leans
 * toward the cursor, swells on hover and flattens with a wobble when pressed. It only
 * transforms, so it never changes layout or the size of a surrounding glass surface.
 * `Button` has this built in; use `Liquid` for plain links and for cards (`preset="card"`).
 * `ripple` adds a water ripple on press; give it a rounded `className` to clip the ripple to.
 *
 * @param {{ as?: 'span' | 'div' | 'article', preset?: keyof typeof liquidPresets,
 *   ripple?: boolean, className?: string, children: import('react').ReactNode }} props
 */
export default function Liquid({ as = 'span', preset = 'control', ripple = false, className, children }) {
  const liquid = useLiquidHover(liquidPresets[preset])
  const ripples = useRipple()
  const Component = components[as]

  return (
    <Component
      ref={liquid.triggerRef}
      style={liquid.triggerStyle}
      className={cn(as === 'span' && 'inline-flex', ripple && 'relative', className)}
      {...liquid.handlers}
      onPointerDown={(event) => {
        liquid.handlers.onPointerDown?.(event)
        if (ripple) ripples.spawn(event)
      }}
    >
      {children}
      {ripple && <Ripples ripples={ripples.ripples} onDone={ripples.remove} />}
    </Component>
  )
}
