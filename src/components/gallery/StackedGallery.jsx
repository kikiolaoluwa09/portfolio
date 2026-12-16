import { AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import DeckCard from './DeckCard'
import { cardPose } from './fan'
import GalleryPreview from './GalleryPreview'

const COMPACT_DECK_QUERY = '(max-width: 479px)'

function subscribeToCompactDeck(onChange) {
  const media = window.matchMedia(COMPACT_DECK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getCompactDeck() {
  return window.matchMedia(COMPACT_DECK_QUERY).matches
}

/**
 * Fanned photo deck. Hovering (mouse) or focusing a card lifts it and parts its
 * neighbours; clicking / tapping / Enter opens it in a full-screen, Photos-style viewer.
 *
 * @param {{ images: Array<{ src: string, alt: string }> }} props
 */
export default function StackedGallery({ images }) {
  const shouldReduceMotion = useReducedMotion()
  const isCompactDeck = useSyncExternalStore(subscribeToCompactDeck, getCompactDeck, () => false)
  const deckRef = useRef(null)
  const hasEnteredView = useInView(deckRef, { once: true, amount: 0.25 })
  const [liftedIndex, setLiftedIndex] = useState(null)
  const [preview, setPreview] = useState(null) // { index, direction } | null
  const [introComplete, setIntroComplete] = useState(false)
  const [removedSources, setRemovedSources] = useState(() => new Set())

  const visibleImages = images.filter((image) => !removedSources.has(image.src))
  const count = visibleImages.length

  const closePreview = useCallback(() => setPreview(null), [])
  const completeIntro = useCallback(() => setIntroComplete(true), [])
  const removePreview = useCallback(
    (src) => {
      setRemovedSources((current) => new Set(current).add(src))
      setPreview((current) => {
        if (!current || count <= 1) return null
        return { index: Math.min(current.index, count - 2), direction: 0 }
      })
    },
    [count],
  )
  const navigatePreview = useCallback(
    (step) =>
      setPreview((current) =>
        current && { index: (current.index + step + count) % count, direction: step },
      ),
    [count],
  )
  // Jumping from the filmstrip slides in from the side the photo sits on.
  const selectPreview = useCallback(
    (index) =>
      setPreview((current) =>
        current && current.index !== index ? { index, direction: index > current.index ? 1 : -1 } : current,
      ),
    [],
  )

  return (
    <>
      {count > 0 ? (
        <div
          ref={deckRef}
          className="relative flex h-72 w-full items-center justify-center sm:h-88"
          onPointerLeave={() => setLiftedIndex(null)}
        >
          {visibleImages.map((image, index) => (
            <DeckCard
              key={image.src}
              index={index}
              count={count}
              image={image}
              pose={cardPose(index, count, liftedIndex, shouldReduceMotion, isCompactDeck)}
              zIndex={index === liftedIndex ? count + 1 : index + 1}
              hasEnteredView={hasEnteredView}
              introComplete={introComplete}
              onIntroComplete={completeIntro}
              isLifted={index === liftedIndex}
              onLift={() => setLiftedIndex(index)}
              onDrop={() => setLiftedIndex((current) => (current === index ? null : current))}
              onOpen={() => setPreview({ index, direction: 0 })}
            />
          ))}
        </div>
      ) : (
        <p role="status" className="py-12 text-center text-gray-600 dark:text-gray-300">
          No snapshots left in this visit.
        </p>
      )}

      {/* Portalled so the fixed overlay escapes the app's stacking contexts (navbar, z-10 wrapper). */}
      {createPortal(
        <AnimatePresence>
          {preview && (
            <GalleryPreview
              key="gallery-preview"
              images={visibleImages}
              index={preview.index}
              direction={preview.direction}
              onClose={closePreview}
              onNavigate={navigatePreview}
              onSelect={selectPreview}
              onDelete={removePreview}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
