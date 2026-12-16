import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import PhoneFrame from './PhoneFrame'
import PhotoActions from './PhotoActions'
import PhotoEffectsMenu from './PhotoEffectsMenu'
import PhotoMoreMenu from './PhotoMoreMenu'
import PhotoScrubber from './PhotoScrubber'
import PhotoStage from './PhotoStage'
import PhotosNavBar from './PhotosNavBar'
import PreviewInfo from './PreviewInfo'
import StageArrows from './StageArrows'
import { trapFocus } from './focusTrap'
import { PHOTO_EFFECTS } from './photoEffects'

// The phone rises out of the page like it was picked up, then settles without wobbling.
const PHONE_SPRING = { type: 'spring', stiffness: 300, damping: 28, mass: 0.9 }
const PHONE_HIDDEN = { opacity: 0, scale: 0.9, y: 36 }
const PHONE_SHOWN = { opacity: 1, scale: 1, y: 0 }
const PHONE_EXIT = { opacity: 0, scale: 0.94, y: 20, transition: { duration: 0.16, ease: 'easeIn' } }
const BACKDROP_FADE = { duration: 0.2 }

/**
 * Snapshot viewer: a physical iPhone over the dimmed page, running a Photos-style detail screen
 * (iPhone status/navigation bars, photo, thumbnail scrubber, Photos toolbar, filters, details sheet).
 * Close: Esc, backdrop click, or the back chevron. Browse: arrow keys, the arrows beside the
 * phone, swiping, or the scrubber. Locks page scroll and returns focus to the opener on close.
 */
export default function GalleryPreview({
  images,
  index,
  direction,
  onClose,
  onNavigate,
  onSelect,
  onDelete,
}) {
  const shouldReduceMotion = useReducedMotion()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const [isInfoOpen, setIsInfoOpen] = useState(false)
  const [isEffectsOpen, setIsEffectsOpen] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const [likedSources, setLikedSources] = useState(() => new Set())
  const [effectsBySource, setEffectsBySource] = useState(() => new Map())
  const [shareStatus, setShareStatus] = useState('')
  const image = images[index]
  const canBrowse = images.length > 1
  const selectedEffect = effectsBySource.get(image.src) ?? 'original'
  const filter = PHOTO_EFFECTS.find((effect) => effect.id === selectedEffect)?.filter ?? 'none'

  useEffect(() => {
    const opener = document.activeElement
    const root = document.documentElement
    const previousOverflow = root.style.overflow

    root.style.overflow = 'hidden'
    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      root.style.overflow = previousOverflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && (isEffectsOpen || isMoreOpen)) {
        setIsEffectsOpen(false)
        setIsMoreOpen(false)
      } else if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && canBrowse) onNavigate(-1)
      else if (event.key === 'ArrowRight' && canBrowse) onNavigate(1)
      else if (event.key === 'Tab') trapFocus(event, dialogRef.current)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [canBrowse, isEffectsOpen, isMoreOpen, onClose, onNavigate])

  const setLiked = (src, liked) =>
    setLikedSources((current) => {
      const next = new Set(current)
      if (liked) next.add(src)
      else next.delete(src)
      return next
    })
  const isLiked = likedSources.has(image.src)

  const handleShare = async () => {
    const url = new URL(image.src, window.location.href).href

    try {
      if (navigator.share) {
        await navigator.share({ title: 'Snapshot', text: image.alt, url })
        setShareStatus('Photo shared')
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        setShareStatus('Photo link copied')
      } else {
        setShareStatus('Sharing is unavailable in this browser')
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setShareStatus('Could not share this photo')
    }
  }

  const handleDelete = () => {
    const confirmed = window.confirm('Remove this photo from the gallery until the page is reloaded?')
    if (confirmed) onDelete(image.src)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : BACKDROP_FADE}
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
    >
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${image.alt}, photo ${index + 1} of ${images.length}`}
        initial={shouldReduceMotion ? false : PHONE_HIDDEN}
        animate={PHONE_SHOWN}
        exit={shouldReduceMotion ? { opacity: 0 } : PHONE_EXIT}
        transition={shouldReduceMotion ? { duration: 0 } : PHONE_SPRING}
        className="relative"
      >
        <PhoneFrame>
          <PhotoStage
            image={image}
            direction={direction}
            canBrowse={canBrowse}
            filter={filter}
            onNavigate={onNavigate}
            onLike={() => setLiked(image.src, true)}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 rounded-b-[2.85rem] bg-linear-to-t from-white/70 via-white/25 to-transparent sm:h-[8.5rem]"
          />
          <div className="absolute inset-x-0 top-2 z-20">
            <PhotosNavBar
              index={index}
              count={images.length}
              isMoreOpen={isMoreOpen}
              onToggleMore={() => {
                setIsMoreOpen((open) => !open)
                setIsEffectsOpen(false)
              }}
              onClose={onClose}
              closeButtonRef={closeButtonRef}
            />
          </div>
          {canBrowse && (
            <div className="absolute inset-x-0 bottom-16 z-20 sm:bottom-20">
              <PhotoScrubber images={images} index={index} onSelect={onSelect} />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 z-20">
            <PhotoActions
              isLiked={isLiked}
              onToggleLike={() => setLiked(image.src, !isLiked)}
              isInfoOpen={isInfoOpen}
              onToggleInfo={() => setIsInfoOpen((open) => !open)}
              isEffectsOpen={isEffectsOpen}
              onToggleEffects={() => {
                setIsEffectsOpen((open) => !open)
                setIsMoreOpen(false)
              }}
              onShare={handleShare}
              onDelete={handleDelete}
              shareStatus={shareStatus}
            />
          </div>
          <AnimatePresence>
            {isInfoOpen && <PreviewInfo key="info" image={image} index={index} count={images.length} />}
          </AnimatePresence>
          {isEffectsOpen && (
            <PhotoEffectsMenu
              selectedEffect={selectedEffect}
              onSelect={(effect) =>
                setEffectsBySource((current) => new Map(current).set(image.src, effect))
              }
            />
          )}
          {isMoreOpen && <PhotoMoreMenu image={image} />}
        </PhoneFrame>

        {canBrowse && <StageArrows onNavigate={onNavigate} />}
      </motion.div>
    </motion.div>
  )
}
