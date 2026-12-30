import { ArrowDown } from 'lucide-react'
import { cn } from '../../lib/cn'

const arrowClass =
  'absolute inset-0 transition-transform duration-500 ease-jelly motion-reduce:transition-none motion-reduce:transform-none'

/**
 * An arrow that dives out of the bottom of its button (`group/button`) while the next one drops in
 * from the top. It nods while it waits.
 */
export default function DivingArrow({ size = 18 }) {
  return (
    <span aria-hidden="true" className="relative block overflow-hidden" style={{ width: size, height: size }}>
      <span className="absolute inset-0 motion-safe:animate-nod">
        <ArrowDown size={size} className={cn(arrowClass, 'group-hover/button:translate-y-[130%] group-active/button:translate-y-[130%]')} />
        <ArrowDown size={size} className={cn(arrowClass, '-translate-y-[130%] group-hover/button:translate-y-0 group-active/button:translate-y-0')} />
      </span>
    </span>
  )
}
