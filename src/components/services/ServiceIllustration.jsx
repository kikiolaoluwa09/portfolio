import { cn } from '../../lib/cn'

/**
 * A service card's illustration, swapped per theme. Both images stay in the DOM and CSS
 * shows the right one, so toggling the theme never waits on a download (the intro loader
 * fetches both up front).
 *
 * @param {{ illustration: import('../../data/services').Service['illustration'], className?: string }} props
 */
export default function ServiceIllustration({ illustration, className }) {
  const imageClass = 'size-full object-contain'

  return (
    <div className={cn('aspect-4/3 w-full', className)}>
      <img
        src={illustration.light}
        alt={illustration.alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className={cn(imageClass, 'dark:hidden')}
      />
      <img
        src={illustration.dark}
        alt={illustration.alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className={cn(imageClass, 'hidden dark:block')}
      />
    </div>
  )
}
