import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { useModalDialog } from '../../../hooks/useModalDialog'
import { playCue } from '../../../lib/sound'
import DeleteSheet from './DeleteSheet'
import EffectsMenu from './EffectsMenu'
import InfoSheet from './InfoSheet'
import MoreMenu from './MoreMenu'
import PhoneFrame from './PhoneFrame'
import { PHOTO_EFFECTS } from './photoEffects'
import PhotoScrubber from './PhotoScrubber'
import PhotoStage from './PhotoStage'
import PhotosNavBar from './PhotosNavBar'
import PhotoToolbar from './PhotoToolbar'
import { copyPhotoLink, sharePhoto } from './sharePhoto'
import StageArrows from './StageArrows'
import { useToast } from './useToast'

// The phone rises out of the page like it was picked up, then settles without wobbling.
const PHONE_SPRING = { type: 'spring', stiffness: 300, damping: 28, mass: 0.9 }
const PHONE_HIDDEN = { opacity: 0, scale: 0.9, y: 36 }
const PHONE_SHOWN = { opacity: 1, scale: 1, y: 0 }
const PHONE_EXIT = { opacity: 0, scale: 0.94, y: 20, transition: { duration: 0.16, ease: 'easeIn' } }
const FADE = { duration: 0.2 }
const SLIDE_MS = 3000

/**
 * Snapshot viewer: an iPhone over the dimmed page, running a Photos-style screen. One panel (menu
 * or sheet) is open at a time. Tapping the photo hides the controls, and Slideshow plays the photos
 * with them hidden.
 *
 * Close: Esc, backdrop click, or the back chevron. Browse: arrow keys, the arrows beside the phone,
 * swiping, or the filmstrip. Likes and filters last while the viewer is open.
 */
export default function GalleryPreview({ images, index, direction, onClose, onNavigate, onSelect, onDelete }) {
  const shouldReduceMotion = useReducedMotion()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const [panel, setPanel] = useState(null) // 'more' | 'effects' | 'info' | 'delete' | null
  const [view, setView] = useState('controls') // 'controls' | 'photo' | 'slideshow'
  const [likedSources, setLikedSources] = useState(() => new Set())
  const [effectsBySource, setEffectsBySource] = useState(() => new Map())
  const [toast, showToast] = useToast()

  const image = images[index]
  const canBrowse = images.length > 1
  const isImmersive = view !== 'controls'
  // Sheets are clear glass, so the controls step aside instead of showing through.
  const areControlsHidden = isImmersive || panel === 'info' || panel === 'delete'
  const isLiked = likedSources.has(image.src)
  const effect = PHOTO_EFFECTS.find(({ id }) => id === effectsBySource.get(image.src)) ?? PHOTO_EFFECTS[0]

  const closePanel = () => setPanel(null)
  const togglePanel = (name) => {
    playCue(panel === name ? 'close' : 'open')
    setPanel((current) => (current === name ? null : name))
  }
  const setEffect = (id) => {
    playCue('select')
    setEffectsBySource((current) => new Map(current).set(image.src, id))
  }
  // The visitor's own browsing; the slideshow turns its photos in silence.
  const browse = (step) => {
    playCue('photo')
    onNavigate(step)
  }
  const pick = (photoIndex) => {
    playCue('select')
    onSelect(photoIndex)
  }

  const setLiked = (liked) => {
    playCue(liked ? 'like' : 'unlike')
    setLikedSources((current) => {
      const next = new Set(current)
      if (liked) next.add(image.src)
      else next.delete(image.src)
      return next
    })
  }

  const handleKey = (key) => {
    if (key === 'Escape') {
      if (panel) closePanel()
      else if (isImmersive) setView('controls')
      else onClose()
      return
    }
    const step = { ArrowLeft: -1, ArrowRight: 1 }[key]
    if (step && canBrowse && panel !== 'delete') browse(step)
    // Anyone using the keyboard needs the controls back.
    if (isImmersive) setView('controls')
  }
  useModalDialog({ dialogRef, initialFocusRef: closeButtonRef, onKey: handleKey })

  const showNextSlide = useEffectEvent(() => onNavigate(1))
  useEffect(() => {
    if (view !== 'slideshow') return undefined
    const timer = setInterval(() => showNextSlide(), SLIDE_MS)
    return () => clearInterval(timer)
  }, [view])

  const playSlideshow = () => {
    closePanel()
    setView('slideshow')
    showToast('Tap the photo to stop')
  }
  const copyLink = async () => {
    closePanel()
    showToast(await copyPhotoLink(image))
  }
  const share = async () => {
    const message = await sharePhoto(image)
    if (message) showToast(message)
  }
  const resetEffect = () => {
    setEffect('original')
    closePanel()
  }
  const deletePhoto = () => {
    closePanel()
    playCue('delete')
    onDelete(image.src)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : FADE}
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
        <PhoneFrame isImmersive={isImmersive} message={toast} isPlaying={view === 'slideshow'}>
          <PhotoStage
            image={image}
            direction={direction}
            canBrowse={canBrowse}
            filter={effect.filter}
            isImmersive={isImmersive}
            onNavigate={browse}
            onTap={() => setView(isImmersive ? 'controls' : 'photo')}
            onLike={() => setLiked(true)}
          />

          <motion.div
            initial={false}
            animate={{ opacity: areControlsHidden ? 0 : 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : FADE}
            inert={areControlsHidden}
            className="pointer-events-none absolute inset-0 z-20"
          >
            <PhotosNavBar
              index={index}
              count={images.length}
              isMoreOpen={panel === 'more'}
              onToggleMore={() => togglePanel('more')}
              onClose={onClose}
              closeButtonRef={closeButtonRef}
            />
            {canBrowse && <PhotoScrubber images={images} index={index} onSelect={pick} />}
            <PhotoToolbar
              isLiked={isLiked}
              onToggleLike={() => setLiked(!isLiked)}
              openPanel={panel}
              onTogglePanel={togglePanel}
              onShare={share}
            />
          </motion.div>

          <AnimatePresence>
            {panel === 'more' && (
              <MoreMenu
                key="more"
                canPlay={canBrowse}
                hasEffect={effect.id !== 'original'}
                onPlay={playSlideshow}
                onCopyLink={copyLink}
                onResetEffect={resetEffect}
                onDelete={() => setPanel('delete')}
                onClose={closePanel}
              />
            )}
            {panel === 'effects' && (
              <EffectsMenu
                key="effects"
                image={image}
                selectedEffect={effect.id}
                onSelect={setEffect}
                onClose={closePanel}
              />
            )}
            {panel === 'info' && (
              <InfoSheet
                key="info"
                image={image}
                index={index}
                count={images.length}
                effectLabel={effect.label}
                onClose={closePanel}
              />
            )}
            {panel === 'delete' && <DeleteSheet key="delete" onConfirm={deletePhoto} onClose={closePanel} />}
          </AnimatePresence>
        </PhoneFrame>

        {canBrowse && <StageArrows onNavigate={browse} />}
      </motion.div>
    </motion.div>
  )
}
