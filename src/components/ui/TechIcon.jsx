import { Folder } from 'lucide-react'
import { tech } from '../../data/tech'
import { cn } from '../../lib/cn'

/**
 * Brand icon for a technology id from the tech registry.
 * @param {{ id: keyof typeof tech, className?: string }} props
 */
export default function TechIcon({ id, className }) {
  const entry = tech[id]
  const Icon = entry?.Icon ?? Folder
  return <Icon aria-hidden="true" className={cn('shrink-0', entry?.className, className)} />
}
