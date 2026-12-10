import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import DeckCard from './DeckCard'
import { cardPose } from './fan'
import GalleryPreview from './GalleryPreview'

/**
 * Fanned photo deck. Hovering (mouse) or focusing a card lifts it and parts its
 * neighbours; clicking / tapping / Enter opens it in a modal phone-frame preview.
 *
 * @param {{ images: Array<{ src: string, alt: string }> }} props
 */
export default function StackedGallery({ images }) {
  const shouldReduceMotion = useReducedMotion()
  const [liftedIndex, setLiftedIndex] = useState(null)
  const [preview, setPreview] = useState(null) // { index, direction } | null

  const count = images.length

  const closePreview = useCallback(() => setPreview(null), [])
  const navigatePreview = useCallback(
    (step) =>
      setPreview((current) =>
        current && { index: (current.index + step + count) % count, direction: step },
      ),
    [count],
  )

  return (
    <>
      <div
        className="relative flex h-72 w-full items-center justify-center sm:h-88"
        onPointerLeave={() => setLiftedIndex(null)}
      >
        {images.map((image, index) => (
          <DeckCard
            key={image.src}
            image={image}
            pose={cardPose(index, count, liftedIndex, shouldReduceMotion)}
            zIndex={index === liftedIndex ? count + 1 : index + 1}
            isLifted={index === liftedIndex}
            onLift={() => setLiftedIndex(index)}
            onDrop={() => setLiftedIndex((current) => (current === index ? null : current))}
            onOpen={() => setPreview({ index, direction: 0 })}
          />
        ))}
      </div>

      {/* Portalled so the fixed overlay escapes the app's stacking contexts (navbar, z-10 wrapper). */}
      {createPortal(
        <AnimatePresence>
          {preview && (
            <GalleryPreview
              key="gallery-preview"
              images={images}
              index={preview.index}
              direction={preview.direction}
              onClose={closePreview}
              onNavigate={navigatePreview}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
