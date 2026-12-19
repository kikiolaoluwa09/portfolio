import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Info, Share, SlidersHorizontal, Trash2 } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { ControlButton, GlassControls } from './GlassControl'
import { controlIconClass, springIconClass } from './viewerStyles'

// Liking beats the heart once: a quick swell, a squash, and a settle.
const LIKE_BEAT = { scale: [1, 1.4, 0.88, 1] }
const LIKE_BEAT_TRANSITION = { duration: 0.45, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }
const ICON_STROKE = 1.75
const OPEN_CLASS = 'bg-gray-900/10 dark:bg-white/15'

/**
 * Photos-style bottom toolbar: Share and Delete circles either side of a Like, Info and Filters
 * capsule.
 *
 * @param {{ isLiked: boolean, onToggleLike: () => void, openPanel: string | null,
 *   onTogglePanel: (panel: 'info' | 'effects' | 'delete') => void, onShare: () => void }} props
 */
export default function PhotoToolbar({ isLiked, onToggleLike, openPanel, onTogglePanel, onShare }) {
  const shouldReduceMotion = useReducedMotion()
  const isInfoOpen = openPanel === 'info'
  const isEffectsOpen = openPanel === 'effects'

  return (
    <div
      role="group"
      aria-label="Photo actions"
      className="absolute inset-x-0 bottom-7 flex items-center justify-between px-6"
    >
      <GlassControls>
        <ControlButton label="Share photo" onClick={onShare}>
          <Share
            aria-hidden="true"
            strokeWidth={ICON_STROKE}
            className={cn(controlIconClass, springIconClass, 'group-hover/button:-translate-y-0.5')}
          />
        </ControlButton>
      </GlassControls>

      <GlassControls className="gap-1.5 px-1.5">
        <ControlButton label="Like photo" onClick={onToggleLike} aria-pressed={isLiked}>
          {/* Beats when it becomes liked; initial={false} keeps already-liked photos still on open. */}
          <motion.span
            className="inline-flex"
            initial={false}
            animate={isLiked && !shouldReduceMotion ? LIKE_BEAT : { scale: 1 }}
            transition={isLiked && !shouldReduceMotion ? LIKE_BEAT_TRANSITION : { duration: 0 }}
          >
            <Heart
              aria-hidden="true"
              strokeWidth={ICON_STROKE}
              fill={isLiked ? 'currentColor' : 'none'}
              className={cn(controlIconClass, 'transition-colors duration-200', isLiked && 'text-red-500')}
            />
          </motion.span>
        </ControlButton>
        <ControlButton
          label="Photo details"
          onClick={() => onTogglePanel('info')}
          aria-expanded={isInfoOpen}
          className={cn(isInfoOpen && OPEN_CLASS)}
        >
          <Info
            aria-hidden="true"
            strokeWidth={ICON_STROKE}
            className={cn(controlIconClass, springIconClass, 'group-hover/button:rotate-12')}
          />
        </ControlButton>
        <ControlButton
          label="Photo filters"
          onClick={() => onTogglePanel('effects')}
          aria-haspopup="menu"
          aria-expanded={isEffectsOpen}
          aria-controls={isEffectsOpen ? 'photo-effects-menu' : undefined}
          className={cn(isEffectsOpen && OPEN_CLASS)}
        >
          <SlidersHorizontal
            aria-hidden="true"
            strokeWidth={ICON_STROKE}
            className={cn(controlIconClass, springIconClass, 'group-hover/button:-rotate-8')}
          />
        </ControlButton>
      </GlassControls>

      <GlassControls>
        <ControlButton label="Delete photo" onClick={() => onTogglePanel('delete')}>
          <Trash2
            aria-hidden="true"
            strokeWidth={ICON_STROKE}
            className={cn(controlIconClass, springIconClass, 'group-hover/button:rotate-8')}
          />
        </ControlButton>
      </GlassControls>
    </div>
  )
}
