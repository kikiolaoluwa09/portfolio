import { motion } from 'framer-motion'
import { tech } from '../../data/tech'
import { usePopReveal } from '../../hooks/usePopReveal'
import { cn } from '../../lib/cn'
import { popVariants } from '../../lib/jelly'
import TechIcon from './TechIcon'

/**
 * Pill list of technologies inside a card. The pills bubble in one after another; hovering or
 * pressing one deepens its fill and springs its icon (ease-jelly overshoots). The pills are
 * labels, not controls, so there's no pointer cursor. `className` positions the list within the card.
 *
 * @param {{ ids: Array<keyof typeof tech>, label: string, className?: string }} props
 */
export default function TechChips({ ids, label, className }) {
  const popReveal = usePopReveal()

  return (
    <motion.ul {...popReveal} aria-label={label} className={cn('flex flex-wrap gap-1.5 sm:gap-2', className)}>
      {ids.map((id) => (
        <motion.li
          key={id}
          variants={popVariants}
          className="group/chip inline-flex items-center gap-1 rounded-full border border-line bg-mist px-2.5 py-1 text-[11px] text-ink transition-colors duration-150 hover:bg-mist-strong active:bg-mist-strong sm:gap-1.5 sm:px-3 sm:text-xs dark:border-transparent dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700 dark:active:bg-gray-700"
        >
          <TechIcon
            id={id}
            className="text-xs transition-transform duration-300 ease-jelly group-hover/chip:-rotate-12 group-hover/chip:scale-125 group-active/chip:-rotate-12 group-active/chip:scale-125 motion-reduce:transition-none motion-reduce:transform-none sm:text-sm"
          />
          {tech[id]?.label ?? id}
        </motion.li>
      ))}
    </motion.ul>
  )
}
