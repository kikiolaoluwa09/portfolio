import { usePlayOnce } from '../../hooks/usePlayOnce'
import { cn } from '../../lib/cn'
import { playCue } from '../../lib/sound'

/**
 * Text that rubber-bands once when the mouse enters it or it is pressed, so touch visitors get
 * the wobble too. Decoration only: it adds no action, so it stays out of the tab order.
 *
 * @param {{ className?: string, children: import('react').ReactNode }} props
 */
export default function JellyTap({ className, children }) {
  const { isPlaying, play, stop } = usePlayOnce()

  return (
    <span
      onPointerEnter={(event) => event.pointerType === 'mouse' && play()}
      onPointerDown={() => {
        playCue('boing')
        play()
      }}
      onAnimationEnd={stop}
      className={cn('inline-block origin-bottom', isPlaying && 'motion-safe:animate-jelly', className)}
    >
      {children}
    </span>
  )
}
