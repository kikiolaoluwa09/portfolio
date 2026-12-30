import { Check } from 'lucide-react'
import { site } from '../../config/site'
import { installSteps } from '../../data/install'
import { cn } from '../../lib/cn'
import { describeMachine } from '../../lib/describeMachine'

/**
 * The loader's words: what is happening, on which machine, how far along, and each step. The boot
 * loader in index.html draws the same title and 0% at the same place; change them together.
 *
 * @param {{ ref: import('react').Ref<HTMLDivElement>, label: string, percent: number, landed: number,
 *   hasSteps: boolean }} props `landed` is how many steps have finished
 */
export default function InstallCopy({ ref, label, percent, landed, hasSteps }) {
  const isInstalled = percent >= 100

  return (
    <div
      ref={ref}
      className="absolute top-[calc(42svh+4.5rem)] right-5 left-5 md:top-[22svh] md:right-auto md:left-[max(2rem,calc(50vw-38rem))] md:w-[min(42vw,34rem)]"
    >
      {/* Always two lines tall, so nothing below moves when the title gets shorter. */}
      <p className="min-h-[2.24em] font-heading text-[clamp(1.6rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-balance">
        {isInstalled ? `${site.brand} is installed` : `Installing ${site.brand} on your local machine`}
      </p>
      <p className="mt-2 text-sm text-ink-muted md:mt-3 md:text-base dark:text-gray-300">{describeMachine()}</p>
      <p
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-3 text-[clamp(3rem,8vw,6.5rem)] leading-none font-bold tracking-tight tabular-nums md:mt-6"
      >
        {percent}%
      </p>

      {hasSteps && (
        <ul aria-hidden="true" className="mt-3 grid gap-1 font-mono text-xs md:mt-6 md:gap-2 md:text-sm">
          {installSteps.map(({ id, name, detail }, index) => (
            <li
              key={id}
              className={cn(
                'grid grid-cols-[1.25rem_4.5rem_1fr] items-center transition-opacity duration-300 md:grid-cols-[1.5rem_5.5rem_1fr]',
                index <= landed ? 'opacity-100' : 'opacity-45',
              )}
            >
              <span>
                <Check
                  size={14}
                  strokeWidth={3}
                  className={cn(
                    'transition-transform duration-300 ease-jelly',
                    index < landed ? 'scale-100' : 'scale-0',
                  )}
                />
              </span>
              <span>{name}</span>
              <span className="truncate text-ink-muted dark:text-gray-300">{detail}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
