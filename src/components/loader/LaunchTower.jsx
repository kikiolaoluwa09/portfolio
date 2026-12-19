import { cn } from '../../lib/cn'

const FLOORS = Array.from({ length: 8 }, (_, index) => 40 + index * 30)
const ARMS = [92, 152] // y of the two walkways to the shuttle

/**
 * Lattice launch tower. Its walkways swing clear once the shuttle is ready to go.
 *
 * @param {{ isClear: boolean }} props
 */
export default function LaunchTower({ isClear }) {
  return (
    <svg
      viewBox="0 0 90 290"
      aria-hidden="true"
      fill="none"
      strokeWidth="2.5"
      strokeLinejoin="round"
      className="size-full overflow-visible stroke-ink-muted dark:stroke-slate-500"
    >
      <path d="M34 34 V2 M18 290 V34 H50 V290" />
      {FLOORS.map((y, index) => (
        <path key={y} d={index % 2 ? `M18 ${y} L50 ${y + 30} M18 ${y} H50` : `M50 ${y} L18 ${y + 30} M18 ${y} H50`} strokeWidth="1.6" />
      ))}
      {ARMS.map((y, index) => (
        <g
          key={y}
          style={{ transformOrigin: `50px ${y}px`, transitionDelay: `${index * 160}ms` }}
          className={cn(
            'transition-transform duration-700 ease-jelly motion-reduce:transition-none',
            isClear && 'rotate-[-68deg]',
          )}
        >
          <path d={`M50 ${y} H88 M50 ${y + 8} H88 V${y} M62 ${y} L74 ${y + 8}`} />
        </g>
      ))}
      <circle cx="34" cy="3" r="4" stroke="none" className="fill-signal motion-safe:animate-twinkle" style={{ transformOrigin: '34px 3px' }} />
    </svg>
  )
}
