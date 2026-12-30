import { appLogos } from '../../data/logos'
import { tech } from '../../data/tech'
import { cn } from '../../lib/cn'
import TechIcon from './TechIcon'

// Each leans its own way, like stickers dropped in a row.
const TILTS = ['-rotate-7', 'rotate-5', '-rotate-4', 'rotate-8']

/**
 * A logo on a small tilted tile that straightens on hover or press. It is sized by the text around
 * it (`text-*` on it or a parent). Decorative: always write the name beside it, or for screen
 * readers.
 *
 * @param {{ id: string, order?: number, className?: string }} props `id` is from `tech.js` or
 *   `appLogos`; `order` is its place in a row, which decides its tilt
 */
export default function LogoTile({ id, order = 0, className }) {
  const appLogo = appLogos[id]

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid size-[1.45em] shrink-0 place-items-center overflow-hidden rounded-[0.4em] bg-white leading-none shadow-[0_0.08em_0.35em_rgb(15_23_42/0.18)] transition-transform duration-300 ease-jelly group-hover/chip:scale-115 group-hover/chip:rotate-0 group-active/chip:scale-115 group-active/chip:rotate-0 hover:scale-115 hover:rotate-0 motion-reduce:transition-none dark:bg-surface-hover dark:shadow-none',
        TILTS[order % TILTS.length],
        className,
      )}
    >
      {appLogo ? (
        <img src={appLogo} alt="" decoding="async" className="size-full object-cover" />
      ) : (
        <TechIcon id={id} className={tech[id]?.isAppIcon ? 'text-[1.45em]' : 'text-[0.92em]'} />
      )}
    </span>
  )
}
