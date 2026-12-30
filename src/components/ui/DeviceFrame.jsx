import { cn } from '../../lib/cn'

/**
 * Plain phone around an app screenshot. A cropped picture gets a phone that fades out where the
 * picture stops, instead of a screen with an empty bottom half.
 *
 * @param {{ screen: import('../../data/projects').Screen, className?: string }} props
 *   `className` sets the width
 */
export default function DeviceFrame({ screen, className }) {
  const { src, alt, isCropped = false } = screen

  return (
    <div
      className={cn(
        'bg-black ring-1 ring-zinc-400 dark:ring-zinc-500',
        isCropped ? 'rounded-t-[1.75rem] px-1.5 pt-1.5 mask-b-from-80%' : 'rounded-[1.75rem] p-1.5',
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        draggable={false}
        className={cn(
          'block w-full bg-white object-cover object-top',
          isCropped ? 'aspect-2/3 rounded-t-[1.4rem]' : 'aspect-9/19 rounded-[1.4rem]',
        )}
      />
    </div>
  )
}
