import { Heart } from 'lucide-react'
import { site } from '../../config/site'
import { usePlayOnce } from '../../hooks/usePlayOnce'
import { cn } from '../../lib/cn'
import { playCue } from '../../lib/sound'

/** Footer credit. The heart beats while the line is hovered, or twice when it is tapped. */
export default function MadeWith() {
  const { isPlaying, play, stop } = usePlayOnce()

  return (
    <p
      onPointerDown={(event) => {
        playCue('heartbeat')
        if (event.pointerType !== 'mouse') play()
      }}
      onAnimationEnd={stop}
      className="group/love font-hand flex flex-wrap items-center gap-2 text-ink-muted dark:text-gray-400"
    >
      <span>Made with</span>
      <Heart
        aria-label="love"
        size={16}
        className={cn(
          'text-coral motion-safe:group-hover/love:animate-heartbeat dark:text-red-500',
          isPlaying && 'motion-safe:animate-heartbeat [animation-iteration-count:2]',
        )}
      />
      <span>by {site.name}</span>
      <span aria-hidden="true" className="hidden sm:inline">·</span>
      <span>© {new Date().getFullYear()} All rights reserved.</span>
    </p>
  )
}
