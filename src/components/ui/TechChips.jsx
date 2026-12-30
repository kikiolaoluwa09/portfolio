import { motion } from 'framer-motion'
import { tech } from '../../data/tech'
import { usePopReveal } from '../../hooks/usePopReveal'
import { cn } from '../../lib/cn'
import { popVariants } from '../../lib/jelly'
import LogoTile from './LogoTile'

// See-through, not hidden, so screen readers still read the name.
const floatingNameClass =
  'pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 scale-90 rounded-md bg-ink px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition duration-200 ease-jelly group-hover/chip:translate-y-0 group-hover/chip:scale-100 group-hover/chip:opacity-100 group-active/chip:translate-y-0 group-active/chip:scale-100 group-active/chip:opacity-100 motion-reduce:transition-none dark:bg-white dark:text-ink'

/**
 * Technologies inside a card, as tilted logo tiles that bubble in one after another and straighten
 * on hover or press. They are labels, not controls, so there's no pointer cursor. `isLogoOnly`
 * overlaps the tiles and floats each name up on hover, for cards that are scanned; names are written
 * out where there is room to read. `className` positions the list.
 *
 * @param {{ ids: Array<keyof typeof tech>, label: string, isLogoOnly?: boolean, className?: string }} props
 */
export default function TechChips({ ids, label, isLogoOnly = false, className }) {
  const popReveal = usePopReveal()

  return (
    <motion.ul
      {...popReveal}
      aria-label={label}
      className={cn('flex flex-wrap', isLogoOnly ? '-space-x-1' : 'gap-x-4 gap-y-2.5', className)}
    >
      {ids.map((id, index) => (
        <motion.li
          key={id}
          variants={popVariants}
          className="group/chip relative inline-flex items-center gap-2 text-sm hover:z-10 active:z-10"
        >
          <LogoTile id={id} order={index} className={isLogoOnly ? 'text-[1.6rem]' : 'text-lg'} />
          <span className={cn(isLogoOnly && floatingNameClass)}>{tech[id]?.label ?? id}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}
