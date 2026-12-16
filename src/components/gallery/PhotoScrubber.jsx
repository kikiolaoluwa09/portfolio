import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'

// The current thumbnail rises out of the strip on a spring, like the Photos scrubber.
const THUMB_SPRING = { type: 'spring', stiffness: 420, damping: 26 }
const CURRENT_SCALE = 1.2

/**
 * Photos-style strip of small thumbnails under the photo. Selecting one jumps to it; the strip
 * keeps the current photo centred. Thumbnails only scale and fade (transform/opacity), so moving
 * through the photos never changes layout.
 *
 * @param {{ images: Array<{ src: string, alt: string }>, index: number, onSelect: (index: number) => void }} props
 */
export default function PhotoScrubber({ images, index, onSelect }) {
  const shouldReduceMotion = useReducedMotion()
  const thumbRefs = useRef([])

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }, [index, shouldReduceMotion])

  return (
    // Vertical padding leaves room for the raised current thumbnail inside the scroller; the
    // side padding lets the first and last thumbnails reach the centre.
    <ul
      aria-label="Photos"
      className="flex shrink-0 gap-1 overflow-x-auto px-[45%] py-2 [scrollbar-width:none] sm:py-2.5"
    >
      {images.map((image, thumbIndex) => {
        const isCurrent = thumbIndex === index
        return (
          // The raised thumbnail sits above its neighbours where it overlaps them.
          <li key={image.src} className={cn('shrink-0', isCurrent && 'relative z-10')}>
            <motion.button
              ref={(node) => {
                thumbRefs.current[thumbIndex] = node
              }}
              type="button"
              onClick={() => onSelect(thumbIndex)}
              aria-label={`Show ${image.alt}`}
              aria-current={isCurrent ? 'true' : undefined}
              initial={false}
              animate={{ scale: isCurrent ? CURRENT_SCALE : 1 }}
              whileHover={shouldReduceMotion || isCurrent ? undefined : { scale: 1.08 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              transition={shouldReduceMotion ? { duration: 0 } : THUMB_SPRING}
              className={cn(
                'block h-8 w-6 cursor-pointer overflow-hidden rounded-md transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 sm:h-9 sm:w-7',
                isCurrent ? 'opacity-100 shadow-md' : 'opacity-60 hover:opacity-100',
              )}
            >
              <img
                src={image.src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
            </motion.button>
          </li>
        )
      })}
    </ul>
  )
}
