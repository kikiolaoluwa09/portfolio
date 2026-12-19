import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cn } from '../../../lib/cn'

const THUMB_SPRING = { type: 'spring', stiffness: 420, damping: 28 }
const CURRENT_SCALE = 1.22
// The strip parts around the current photo, as in Photos.
const PART_PX = 6

/**
 * Photos-style filmstrip above the toolbar. Selecting a thumbnail jumps to it, and the strip keeps
 * the current photo centred. Thumbnails only move, scale and fade, so browsing never changes layout.
 *
 * @param {{ images: Array<{ src: string, alt: string }>, index: number,
 *   onSelect: (index: number) => void }} props
 */
export default function PhotoScrubber({ images, index, onSelect }) {
  const shouldReduceMotion = useReducedMotion()
  const stripRef = useRef(null)
  const hasCentredRef = useRef(false)

  useEffect(() => {
    const strip = stripRef.current
    const thumb = strip?.children[index]
    if (!thumb) return
    // Not `scrollIntoView`, which can scroll the phone's screen as well.
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: shouldReduceMotion || !hasCentredRef.current ? 'auto' : 'smooth',
    })
    hasCentredRef.current = true
  }, [index, shouldReduceMotion])

  return (
    // The side padding lets the first and last thumbnails reach the centre.
    <ul
      ref={stripRef}
      aria-label="Photos"
      className="pointer-events-auto absolute inset-x-0 bottom-22 flex gap-0.5 overflow-x-auto overscroll-contain px-[calc(50%-var(--spacing)*3.5)] py-2 [scrollbar-width:none]"
    >
      {images.map((image, thumbIndex) => {
        const isCurrent = thumbIndex === index
        return (
          <li key={image.src} className={cn('shrink-0', isCurrent && 'relative z-10')}>
            <motion.button
              type="button"
              onClick={() => onSelect(thumbIndex)}
              aria-label={`Show ${image.alt}`}
              aria-current={isCurrent ? 'true' : undefined}
              initial={false}
              animate={{ scale: isCurrent ? CURRENT_SCALE : 1, x: Math.sign(thumbIndex - index) * PART_PX }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              transition={shouldReduceMotion ? { duration: 0 } : THUMB_SPRING}
              className={cn(
                'block h-10 w-7 cursor-pointer overflow-hidden rounded-sm transition-opacity duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none dark:focus-visible:ring-sky-400',
                isCurrent ? 'opacity-100 shadow-md' : 'opacity-70 hover:opacity-100 active:opacity-100',
              )}
            >
              <img
                src={image.src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none size-full select-none object-cover"
              />
            </motion.button>
          </li>
        )
      })}
    </ul>
  )
}
