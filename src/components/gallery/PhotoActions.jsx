import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Info, Share2, SlidersHorizontal, Trash2 } from 'lucide-react'
import { cn } from '../../lib/cn'
import LiquidGlass from '../glass/LiquidGlass'
import Button from '../ui/Button'
import { screenButtonClass, screenGlassStyle, springIconClass } from './previewControls'

// Liking beats the heart once: a quick swell, a squash, and a settle.
const LIKE_BEAT = { scale: [1, 1.4, 0.88, 1] }
const LIKE_BEAT_TRANSITION = { duration: 0.45, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }

/**
 * Photos-style bottom toolbar: Share and Delete flank the Like, Info and Effects capsule.
 * Likes only last while the viewer is open; they're a playful touch, not saved anywhere.
 *
 * @param {{ isLiked: boolean, onToggleLike: () => void, isInfoOpen: boolean,
 *   onToggleInfo: () => void, isEffectsOpen: boolean, onToggleEffects: () => void,
 *   onShare: () => void, onDelete: () => void, shareStatus: string }} props
 */
export default function PhotoActions({
  isLiked,
  onToggleLike,
  isInfoOpen,
  onToggleInfo,
  isEffectsOpen,
  onToggleEffects,
  onShare,
  onDelete,
  shareStatus,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative z-10 flex w-full shrink-0 justify-center px-4 pt-2 pb-7 max-[359px]:px-1">
      {shareStatus && (
        <p
          role="status"
          className="absolute bottom-full left-1/2 mb-1 max-w-[calc(100%-2rem)] -translate-x-1/2 truncate rounded-full bg-gray-900/80 px-3 py-1 text-xs text-white dark:bg-white/90 dark:text-gray-900"
        >
          {shareStatus}
        </p>
      )}
      <div
        role="group"
        aria-label="Photo actions"
        className="flex w-full max-w-80 items-center justify-between gap-1 max-[359px]:gap-0 sm:gap-2"
      >
        <LiquidGlass radius="pill" rim={false} style={screenGlassStyle} className="shrink-0 rounded-full">
          <Button
            variant="icon"
            size="icon"
            onClick={onShare}
            aria-label="Share photo"
            className={cn('shrink-0', screenButtonClass)}
          >
            <Share2 aria-hidden="true" size={19} className={springIconClass} />
          </Button>
        </LiquidGlass>

        <LiquidGlass radius="pill" rim={false} style={screenGlassStyle} className="flex items-center gap-0.5 p-1">
          <Button
            variant="icon"
            size="icon"
            onClick={onToggleLike}
            aria-label={isLiked ? 'Unlike photo' : 'Like photo'}
            aria-pressed={isLiked}
            className={cn('z-10', screenButtonClass)}
          >
            {/* Beats when it becomes liked; initial={false} keeps already-liked photos still on open. */}
            <motion.span
              className="inline-flex"
              initial={false}
              animate={isLiked && !shouldReduceMotion ? LIKE_BEAT : { scale: 1 }}
              transition={isLiked && !shouldReduceMotion ? LIKE_BEAT_TRANSITION : { duration: 0 }}
            >
              <Heart
                aria-hidden="true"
                size={19}
                fill={isLiked ? 'currentColor' : 'none'}
                className={cn('transition-colors duration-200', isLiked && 'text-red-500')}
              />
            </motion.span>
          </Button>
          <Button
            variant="icon"
            size="icon"
            onClick={onToggleInfo}
            aria-label={isInfoOpen ? 'Hide photo details' : 'Show photo details'}
            aria-pressed={isInfoOpen}
            className={cn('z-10', screenButtonClass, isInfoOpen && 'bg-gray-900/8')}
          >
            <motion.span
              className="inline-flex"
              animate={isInfoOpen && !shouldReduceMotion ? { rotate: 12, scale: 1.08 } : { rotate: 0, scale: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 22 }
              }
            >
              <Info
                aria-hidden="true"
                size={19}
                className={cn(springIconClass, 'group-hover/button:scale-115')}
              />
            </motion.span>
          </Button>
          <Button
            variant="icon"
            size="icon"
            onClick={onToggleEffects}
            aria-label={isEffectsOpen ? 'Hide photo filters' : 'Show photo filters'}
            aria-pressed={isEffectsOpen}
            className={cn('z-10', screenButtonClass, isEffectsOpen && 'bg-gray-900/8')}
          >
            <SlidersHorizontal
              aria-hidden="true"
              size={19}
              className={cn(springIconClass, 'group-hover/button:-rotate-8')}
            />
          </Button>
        </LiquidGlass>

        <LiquidGlass radius="pill" rim={false} style={screenGlassStyle} className="shrink-0 rounded-full">
          <Button
            variant="icon"
            size="icon"
            onClick={onDelete}
            aria-label="Delete photo"
            className={cn('shrink-0', screenButtonClass)}
          >
            <Trash2 aria-hidden="true" size={19} className={springIconClass} />
          </Button>
        </LiquidGlass>
      </div>
    </div>
  )
}
