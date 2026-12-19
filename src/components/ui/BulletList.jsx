import { motion } from 'framer-motion'
import { usePopReveal } from '../../hooks/usePopReveal'
import { popVariants } from '../../lib/jelly'
import { cn } from '../../lib/cn'

/**
 * Short points that bubble in one after another. Each bullet swells while its line is hovered
 * or pressed.
 *
 * @param {{ items: string[], className?: string }} props `className` sets spacing and font
 */
export default function BulletList({ items, className }) {
  const listReveal = usePopReveal()

  return (
    <motion.ul {...listReveal} className={cn('text-xs text-ink sm:text-sm dark:text-gray-100', className)}>
      {items.map((text) => (
        <motion.li key={text} variants={popVariants} className="group/item flex origin-left items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 ease-jelly group-hover/item:scale-175 group-active/item:scale-175 motion-reduce:transition-none motion-reduce:transform-none dark:bg-gray-300"
          />
          <span>{text}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}
