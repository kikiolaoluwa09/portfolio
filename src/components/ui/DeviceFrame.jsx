import { cn } from '../../lib/cn'

// Action button and volume on the left, side button on the right.
const SIDE_BUTTONS = [
  '-left-[0.8%] top-[18%] h-[3.6%]',
  '-left-[0.8%] top-[25%] h-[6.8%]',
  '-left-[0.8%] top-[33.5%] h-[6.8%]',
  '-right-[0.8%] top-[28%] h-[11%]',
]

/**
 * An iPhone around an app screenshot: metal band, black bezel and Dynamic Island. The phone takes
 * the picture's own shape, so nothing is cut off, but the picture needs clear space at the top
 * centre for the island. Everything is in percentages (corners across / down) so it stays in
 * proportion at every size.
 *
 * @param {{ screen: import('../../data/projects').Screen, className?: string }} props
 *   `className` sets the width
 */
export default function DeviceFrame({ screen, className }) {
  return (
    <div className={cn('relative', className)}>
      {SIDE_BUTTONS.map((place) => (
        <span
          key={place}
          aria-hidden="true"
          className={cn('absolute w-[2%] rounded-xs bg-zinc-400 dark:bg-zinc-500', place)}
        />
      ))}

      <div className="relative rounded-[18%/8.6%] bg-linear-to-br from-zinc-200 via-zinc-400 to-zinc-300 p-[1.1%] dark:from-zinc-400 dark:via-zinc-600 dark:to-zinc-500">
        <div className="rounded-[17.3%/8.2%] bg-black p-[3%]">
          <div className="relative">
            <img
              src={screen.src}
              alt={screen.alt}
              decoding="async"
              draggable={false}
              className="block h-auto w-full rounded-[14.5%/6.7%] bg-white"
            />
            <span
              aria-hidden="true"
              className="absolute top-[1.3%] left-1/2 h-[4.1%] w-[30%] -translate-x-1/2 rounded-full bg-black"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
