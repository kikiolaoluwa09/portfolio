import { AnimatePresence } from 'framer-motion'
import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { playCue } from '../../lib/sound'
import SnapshotDeck from './SnapshotDeck'
import GalleryPreview from './viewer/GalleryPreview'

/**
 * Snapshots: a fanned deck whose cards can be lifted, dragged into a new order and opened in a
 * full-screen, Photos-style viewer. The deck and the viewer's filmstrip share one list, so they
 * always show the same photos in the same order. Reordering and deleting last until reload.
 *
 * @param {{ images: Array<{ src: string, alt: string }> }} props
 */
export default function StackedGallery({ images }) {
  const [photos, setPhotos] = useState(images)
  const [preview, setPreview] = useState(null) // { src, direction } | null
  const count = photos.length
  const previewIndex = preview ? photos.findIndex((photo) => photo.src === preview.src) : -1

  const openPreview = useCallback((src) => {
    playCue('open')
    setPreview({ src, direction: 0 })
  }, [])
  const closePreview = useCallback(() => {
    playCue('close')
    setPreview(null)
  }, [])
  const navigatePreview = useCallback(
    (step) =>
      setPreview((current) => {
        if (!current) return null
        const index = photos.findIndex((photo) => photo.src === current.src)
        return { src: photos[(index + step + count) % count].src, direction: step }
      }),
    [photos, count],
  )
  // Jumping from the filmstrip slides in from the side the photo sits on.
  const selectPreview = useCallback(
    (index) =>
      setPreview((current) => {
        if (!current) return null
        const currentIndex = photos.findIndex((photo) => photo.src === current.src)
        if (currentIndex === index) return current
        return { src: photos[index].src, direction: index > currentIndex ? 1 : -1 }
      }),
    [photos],
  )

  const removePhoto = (src) => {
    const index = photos.findIndex((photo) => photo.src === src)
    const remaining = photos.filter((photo) => photo.src !== src)
    const next = remaining[Math.min(index, remaining.length - 1)]
    setPhotos(remaining)
    setPreview(next ? { src: next.src, direction: 0 } : null)
  }

  return (
    <>
      {count > 0 ? (
        <SnapshotDeck images={photos} onReorder={setPhotos} onOpen={openPreview} />
      ) : (
        <p role="status" className="py-12 text-center text-ink-muted dark:text-gray-300">
          No snapshots left in this visit.
        </p>
      )}

      {/* Portalled so the fixed overlay escapes the app's stacking contexts (navbar, z-10 wrapper). */}
      {createPortal(
        <AnimatePresence>
          {previewIndex !== -1 && (
            <GalleryPreview
              key="gallery-preview"
              images={photos}
              index={previewIndex}
              direction={preview.direction}
              onClose={closePreview}
              onNavigate={navigatePreview}
              onSelect={selectPreview}
              onDelete={removePhoto}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
