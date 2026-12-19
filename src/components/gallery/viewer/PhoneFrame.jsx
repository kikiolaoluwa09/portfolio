import { cn } from '../../../lib/cn'
import StatusBar from './StatusBar'

// Action button and volume on the left, side button on the right.
const SIDE_BUTTONS = [
  '-left-0.75 top-40 h-8',
  '-left-0.75 top-56 h-15',
  '-left-0.75 top-75 h-15',
  '-right-0.75 top-62 h-25',
]
// The plastic breaks in the metal band.
const ANTENNA_BANDS = ['left-0 top-24', 'right-0 top-24', 'left-0 bottom-24', 'right-0 bottom-24']

/**
 * A physical iPhone: metal band with its buttons, black bezel, Dynamic Island, status bar and home
 * indicator, in the real proportions (a 402 x 874pt screen). `.phone-device` makes one spacing
 * step 4pt, so everything inside scales with the phone.
 *
 * @param {{ isImmersive: boolean, children: import('react').ReactNode }} props `isImmersive` hides
 *   the status bar, as Photos does when only the photo is showing. `children` fill the whole screen.
 */
export default function PhoneFrame({ isImmersive, children }) {
  return (
    // On wider screens, the arrows beside the phone need room.
    <div className="phone-device isolate w-[min(22rem,calc((100svh-2rem)*0.43),calc(100vw-2.5rem))] sm:w-[min(22rem,calc((100svh-2rem)*0.43),calc(100vw-11rem))]">
      <div className="relative">
        {SIDE_BUTTONS.map((place) => (
          <span
            key={place}
            aria-hidden="true"
            className={cn(
              'absolute w-2 rounded-xs bg-linear-to-b from-zinc-400 via-zinc-200 to-zinc-500 dark:from-zinc-700 dark:via-zinc-500 dark:to-zinc-700',
              place,
            )}
          />
        ))}

        <div className="relative rounded-[calc(var(--spacing)*19.75)] bg-linear-to-br from-zinc-200 via-zinc-400 to-zinc-300 p-1 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.75)] dark:from-zinc-500 dark:via-zinc-700 dark:to-zinc-600">
          {ANTENNA_BANDS.map((place) => (
            <span key={place} aria-hidden="true" className={cn('absolute h-1.25 w-1 bg-black/20', place)} />
          ))}

          <div className="rounded-[calc(var(--spacing)*18.75)] bg-black p-3.25 ring-1 ring-black/60">
            <div className="relative isolate aspect-402/874 overflow-hidden rounded-[calc(var(--spacing)*15.5)] bg-white text-gray-900 dark:bg-black dark:text-white">
              {children}

              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-x-0 top-0 z-20 transition-opacity duration-300 motion-reduce:transition-none',
                  isImmersive && 'opacity-0',
                )}
              >
                <StatusBar />
              </div>
              {/* Dynamic Island, with the camera lens just visible in it */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-1/2 z-50 flex h-9.25 w-31 -translate-x-1/2 items-center justify-end rounded-full bg-black pr-3"
              >
                <span className="flex size-3 items-center justify-center rounded-full bg-zinc-900 ring-1 ring-zinc-800">
                  <span className="size-1.25 rounded-full bg-slate-800" />
                </span>
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute bottom-2 left-1/2 z-50 h-1.25 w-35 -translate-x-1/2 rounded-full transition-colors duration-300 motion-reduce:transition-none dark:bg-white',
                  isImmersive ? 'bg-white' : 'bg-gray-900',
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
