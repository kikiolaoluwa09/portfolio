import { cn } from '../../lib/cn'
import PaperPlane from '../ui/PaperPlane'

// Each sketch is drawn twice, slightly off, like a pencil going over its own line. `place` keeps
// them to the edges of the screen, clear of the text; the smaller ones wait for wider screens.
const SKETCHES = [
  {
    id: 'looping flight',
    place: 'top-[15%] right-[3%] w-32 rotate-6 sm:w-36 2xl:w-52',
    viewBox: '0 0 200 110',
    lines: ['M6 92 Q48 100 78 70 Q108 34 82 24 Q58 20 66 48 Q80 84 138 48', 'M146 44 L190 22 L164 62 L158 50 Z M190 22 L158 50'],
  },
  {
    id: 'pencil',
    place: 'bottom-[9%] left-[2%] w-28 -rotate-12 sm:w-34 2xl:w-48',
    viewBox: '0 0 200 50',
    lines: ['M36 12 H168 Q178 12 178 25 Q178 38 168 38 H36 L8 25 Z M36 12 Q42 25 36 38 M18 20.5 Q21 25 18 29.5', 'M152 12 V38 M158 12 V38 M38 21 H151 M38 30 H151'],
  },
  {
    id: 'folded sheet',
    place: 'top-[54%] left-[2%] hidden w-28 -rotate-6 md:block',
    viewBox: '0 0 110 130',
    lines: ['M10 8 H74 L100 34 V122 H10 Z M74 8 V34 H100', 'M24 52 H84 M24 68 H78 M24 84 H86 M24 100 H60'],
  },
  {
    id: 'code brackets',
    place: 'top-[46%] right-[2%] hidden w-28 rotate-3 lg:block',
    viewBox: '0 0 120 70',
    lines: ['M36 12 L10 35 L36 58 M84 12 L110 35 L84 58', 'M70 8 L50 62'],
  },
  {
    id: 'stars',
    place: 'top-[24%] left-[5%] w-16 sm:w-24',
    viewBox: '0 0 100 80',
    lines: ['M30 8 L36 26 L55 26 L40 37 L46 56 L30 45 L14 56 L20 37 L5 26 L24 26 Z', 'M78 44 V64 M68 54 H88 M71 47 L85 61 M85 47 L71 61'],
  },
]

/**
 * Light mode's backdrop, as `ShootingStars` is dark mode's: a sheet of dotted paper (the dots are
 * on `body`) with faint pencil sketches in the margins and, with `hasPlanes`, two paper planes
 * gliding across it. CSS only; in dark mode it is `display: none`, which stops the planes too.
 *
 * @param {{ hasPlanes?: boolean }} props
 */
export default function PaperDesk({ hasPlanes = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden dark:hidden">
      {SKETCHES.map(({ id, place, viewBox, lines }) => (
        <svg
          key={id}
          viewBox={viewBox}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('absolute stroke-graphite', place)}
        >
          {lines.map((d) => (
            <g key={d}>
              <path d={d} strokeWidth="1.8" opacity="0.3" />
              <path d={d} strokeWidth="1.1" opacity="0.2" transform="translate(1.6 -1.2) rotate(0.8)" />
            </g>
          ))}
        </svg>
      ))}
      {hasPlanes && (
        <>
          <PaperPlane className="top-[20%] w-28 opacity-70 [animation-duration:46s] sm:w-40" />
          <PaperPlane className="top-[68%] w-20 opacity-50 [animation-delay:-38s] [animation-duration:64s] sm:w-28" />
        </>
      )}
    </div>
  )
}
