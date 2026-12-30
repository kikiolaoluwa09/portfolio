import { motion, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { DRAG_LABEL } from '../cursor/cursorSpecs'
import Button from '../ui/Button'
import DeviceFrame from '../ui/DeviceFrame'
import { useCarousel } from './useCarousel'

// A pile of phones: each one behind shows this much past the one in front, then less.
const STEP_PX = 70
const FAR_STEP_PX = 32
// Two phones changing places swing apart by this much, so neither passes through the other.
const PART_PX = 62
const LEAN_DEG = 5
const SINK_PX = 9
const DRAG_PX_PER_SLIDE = 110
// Fewer slides than this would leave a hole on the far side of the loop, so they repeat.
const MIN_SLIDES = 5
// Subtle: the front phone is only a little bigger than the ones behind it.
const SHRINK_PER_SLIDE = 0.1
const FADE_FROM = 1.9
const FADE_TO = 2.4

const controlClass =
  'size-11 bg-white/50 hover:bg-white/80 dark:bg-white/12 dark:hover:bg-white/22'

/** How far a slide is from the middle, the short way round the loop. */
function offsetFrom(position, index, count) {
  const offset = (((index - position) % count) + count) % count
  return offset > count / 2 ? offset - count : offset
}

/** Where a phone sits, in px from the middle, for its place in the pile. */
function reach(offset) {
  const steps = Math.abs(offset)
  const near = Math.min(steps, 1)
  return Math.sign(offset) * (near * STEP_PX + Math.max(0, steps - 1) * FAR_STEP_PX + Math.sin(near * Math.PI) * PART_PX)
}

function Slide({ screen, index, count, isRepeat, position, squash }) {
  const offset = useTransform(position, (value) => offsetFrom(value, index, count))
  const size = (value) => 1 - Math.min(Math.abs(value), 2) * SHRINK_PER_SLIDE
  const x = useTransform(offset, reach)
  const y = useTransform(offset, (value) => Math.min(Math.abs(value), 2) * SINK_PX)
  const rotate = useTransform(offset, (value) => Math.max(-2, Math.min(2, value)) * LEAN_DEG)
  // Moving stretches the phones sideways like gel; they wobble back when they stop.
  const scaleX = useTransform(() => size(offset.get()) * (1 + squash.get()))
  const scaleY = useTransform(() => size(offset.get()) * (1 - squash.get() * 0.7))
  const opacity = useTransform(offset, (value) => 1 - Math.min(1, Math.max(0, (Math.abs(value) - FADE_FROM) / (FADE_TO - FADE_FROM))))
  const captionOpacity = useTransform(offset, (value) => Math.max(0, 1 - Math.abs(value) * 2.4))
  const zIndex = useTransform(offset, (value) => 10 - Math.round(Math.abs(value) * 2))

  return (
    <motion.li
      aria-hidden={isRepeat || undefined}
      style={{ x, y, rotate, scaleX, scaleY, opacity, zIndex }}
      className="pointer-events-none col-start-1 row-start-1 w-40 origin-bottom self-center justify-self-center will-change-transform"
    >
      <DeviceFrame screen={isRepeat ? { ...screen, alt: '' } : screen} />
      <motion.p style={{ opacity: captionOpacity }} className="mt-2 text-center text-sm font-medium whitespace-nowrap">
        {screen.caption}
      </motion.p>
    </motion.li>
  )
}

/**
 * A pile of phones that shuffles itself: the front one swings out and slips behind as the next comes
 * forward, growing a little. Drag, flick, or use the buttons.
 *
 * @param {{ screens: import('../../data/projects').Screen[], label: string }} props
 */
export default function ScreenCarousel({ screens, label }) {
  const { position, squash, isPlaying, togglePlaying, moveBy, handlers } = useCarousel(DRAG_PX_PER_SLIDE)
  const copies = Math.ceil(MIN_SLIDES / screens.length)
  const slides = Array.from({ length: copies }, () => screens).flat()

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} data-cursor={DRAG_LABEL} {...handlers} className="min-w-0">
      {/* Pan-y: a finger moves the phones sideways and still scrolls the preview up and down. */}
      <ul className="grid cursor-grab grid-cols-1 touch-pan-y overflow-hidden py-3 mask-x-from-92% select-none active:cursor-grabbing">
        {slides.map((screen, index) => (
          <Slide
            key={`${screen.src}-${index}`}
            screen={screen}
            index={index}
            count={slides.length}
            isRepeat={index >= screens.length}
            position={position}
            squash={squash}
          />
        ))}
      </ul>

      <div className="mt-1 flex justify-center gap-2">
        <Button variant="icon" size="icon" onClick={() => moveBy(-1)} aria-label="Previous screen" className={controlClass}>
          <ChevronLeft aria-hidden="true" size={18} />
        </Button>
        <Button
          variant="icon"
          size="icon"
          onClick={togglePlaying}
          aria-label={isPlaying ? 'Pause screens' : 'Play screens'}
          className={controlClass}
        >
          {isPlaying ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
        </Button>
        <Button variant="icon" size="icon" onClick={() => moveBy(1)} aria-label="Next screen" className={controlClass}>
          <ChevronRight aria-hidden="true" size={18} />
        </Button>
      </div>
    </div>
  )
}
