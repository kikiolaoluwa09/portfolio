import { cn } from '../../lib/cn'

/**
 * Plain phone around an app screenshot. The phone takes the picture's own shape, so nothing is cut
 * off. Corners are percentages (across / down) so they stay in proportion at every size.
 *
 * @param {{ screen: import('../../data/projects').Screen, className?: string }} props
 *   `className` sets the width
 */
export default function DeviceFrame({ screen, className }) {
  return (
    <div className={cn('rounded-[13%/6.3%] bg-black p-1.5 ring-1 ring-zinc-400 dark:ring-zinc-500', className)}>
      <img
        src={screen.src}
        alt={screen.alt}
        decoding="async"
        draggable={false}
        className="block h-auto w-full rounded-[10%/4.7%] bg-white"
      />
    </div>
  )
}
