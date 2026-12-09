import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const DECK_CARDS = [
  { rotate: -14, x: -64, y: 20 },
  { rotate: -8.5, x: -38, y: 7 },
  { rotate: -3, x: -12, y: 0 },
  { rotate: 3, x: 12, y: 0 },
  { rotate: 8.5, x: 38, y: 7 },
  { rotate: 14, x: 64, y: 20 },
]

/** Interactive fanned photo deck that pops the hovered photo into an iOS bezel preview. */
export default function StackedGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const deckRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const activeImage = activeIndex !== null ? images[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
    }

    const handlePointerDown = (event) => {
      if (deckRef.current && !deckRef.current.contains(event.target)) {
        setActiveIndex(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [activeIndex])

  return (
    <div className="relative flex flex-col items-center">
      {/* Fanned & angled photo deck */}
      <div
        ref={deckRef}
        className="relative flex h-72 w-full max-w-lg items-center justify-center sm:h-88 sm:max-w-2xl"
        onMouseLeave={() => setActiveIndex(null)}
      >
        {images.map((image, index) => {
          const base = DECK_CARDS[index % DECK_CARDS.length]
          const isActive = activeIndex === index
          const hasSelection = activeIndex !== null
          const spreadOffset = hasSelection && !isActive ? (index < activeIndex ? -12 : 12) : 0

          return (
            <motion.button
              key={image.src}
              type="button"
              aria-label={`Preview ${image.alt}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => setActiveIndex((prev) => (prev === index ? null : index))}
              initial={false}
              animate={
                shouldReduceMotion
                  ? { rotate: base.rotate, x: base.x }
                  : {
                      rotate: base.rotate + (hasSelection && !isActive ? (index < activeIndex ? -2 : 2) : 0),
                      x: base.x + spreadOffset,
                      y: base.y,
                    }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.85 }}
              style={{ zIndex: index + 1 }}
              className="absolute h-48 w-34 cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:h-64 sm:w-44 md:h-72 md:w-48"
            >
              <motion.div
                initial={false}
                animate={
                  shouldReduceMotion
                    ? { opacity: isActive ? 0 : 1 }
                    : isActive
                      ? { opacity: 0, scale: 0.78, y: -28 }
                      : { opacity: 1, scale: 1, y: 0 }
                }
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-white/90 bg-zinc-100 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.45)] dark:border-zinc-700/90 dark:bg-zinc-900"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-white/15"
                />
              </motion.div>
            </motion.button>
          )
        })}
      </div>

      {/* Animated iOS bezel pop-up preview */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            key={activeImage.src}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 20, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 14, rotate: 1.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24, mass: 0.8 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Outer iPhone titanium bezel */}
            <div className="relative w-60 rounded-[2.6rem] border-[3px] border-zinc-600/80 bg-zinc-950 p-2.5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/15 sm:w-68 md:w-76 dark:border-zinc-700">
              {/* Side hardware buttons */}
              <span aria-hidden="true" className="absolute top-20 -left-1 h-7 w-0.5 rounded-l bg-zinc-600" />
              <span aria-hidden="true" className="absolute top-30 -left-1 h-10 w-0.5 rounded-l bg-zinc-600" />
              <span aria-hidden="true" className="absolute top-24 -right-1 h-12 w-0.5 rounded-r bg-zinc-600" />

              {/* Inner screen */}
              <div className="relative flex aspect-[9/16] items-center justify-center overflow-hidden rounded-[2rem] bg-black">
                {/* Dynamic Island */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-1/2 z-20 flex h-4 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 ring-1 ring-sky-900/60" />
                </div>

                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-full w-full object-contain"
                />

                {/* Home indicator */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1 w-20 -translate-x-1/2 rounded-full bg-white/75"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
