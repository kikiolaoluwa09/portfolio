import { tech } from '../../data/tech'
import { cn } from '../../lib/cn'
import TechIcon from './TechIcon'

/**
 * Pill list of technologies inside a card. Hovering a pill deepens its fill and springs its
 * icon (ease-jelly overshoots). The pills are labels, not controls, so there's no pointer
 * cursor. `className` positions the list within the card.
 *
 * @param {{ ids: Array<keyof typeof tech>, label: string, className?: string }} props
 */
export default function TechChips({ ids, label, className }) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-1.5 sm:gap-2', className)}>
      {ids.map((id) => (
        <li
          key={id}
          className="group/chip inline-flex items-center gap-1 rounded-full bg-gray-200 px-2.5 py-1 text-[11px] text-gray-900 transition-colors duration-150 hover:bg-gray-300 sm:gap-1.5 sm:px-3 sm:text-xs dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
        >
          <TechIcon
            id={id}
            className="text-xs transition-transform duration-300 ease-jelly group-hover/chip:-rotate-12 group-hover/chip:scale-125 motion-reduce:transition-none motion-reduce:transform-none sm:text-sm"
          />
          {tech[id]?.label ?? id}
        </li>
      ))}
    </ul>
  )
}
