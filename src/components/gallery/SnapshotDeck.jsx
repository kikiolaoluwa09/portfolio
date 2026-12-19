import { useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import DeckCard from './DeckCard'
import {
  cardPose,
  heldPose,
  indexAfterMove,
  limitDrag,
  moveItem,
  nearestSlot,
  slotCenters,
} from './fan'
import ShuffleButton from './ShuffleButton'
import { useDeckShuffle } from './useDeckShuffle'
import { useDeckTier } from './useDeckTier'

const STAGGER_SECONDS = 0.035
// Where every card waits while the deck is being shuffled.
const PILE_POSE = { x: 0, y: 0, rotate: 0, scale: 0.94 }

/**
 * The fanned, reorderable deck. Cards are tracked by `src`, so a lifted or dragged card keeps its
 * state while its position changes.
 *
 * @param {{ images: Array<{ src: string, alt: string }>, onReorder: (images: Array<{ src: string, alt: string }>) => void,
 *   onOpen: (src: string) => void }} props
 */
export default function SnapshotDeck({ images, onReorder, onOpen }) {
  const shouldReduceMotion = useReducedMotion()
  const tier = useDeckTier()
  const deckRef = useRef(null)
  const deckWidthRef = useRef(0)
  const hasEnteredView = useInView(deckRef, { once: true, amount: 0.25 })
  const [introComplete, setIntroComplete] = useState(false)
  const [liftedSrc, setLiftedSrc] = useState(null)
  const [drag, setDrag] = useState(null) // { from, to } slot indexes | null
  const [announcement, setAnnouncement] = useState('')
  const { phase: shufflePhase, shuffle } = useDeckShuffle(images, onReorder)

  const count = images.length
  const centers = slotCenters(count, tier)
  const liftedPosition = images.findIndex((image) => image.src === liftedSrc)
  const liftedIndex = liftedPosition === -1 ? null : liftedPosition
  const isStaggered = shufflePhase === 'deal' || (hasEnteredView && !introComplete)

  // Touch has no "leave", so a lifted card is put down by pressing anywhere else.
  const hasLiftedCard = liftedSrc !== null
  useEffect(() => {
    if (!hasLiftedCard) return undefined
    const handlePress = (event) => {
      const deck = deckRef.current
      const isOnCard = deck?.contains(event.target) && event.target !== deck
      if (event.pointerType !== 'mouse' && !isOnCard) setLiftedSrc(null)
    }
    document.addEventListener('pointerdown', handlePress)
    return () => document.removeEventListener('pointerdown', handlePress)
  }, [hasLiftedCard])

  const completeIntro = useCallback(() => setIntroComplete(true), [])

  function moveCard(from, to) {
    if (to < 0 || to >= count || to === from) return
    onReorder(moveItem(images, from, to))
    setAnnouncement(`${images[from].alt}: moved to position ${to + 1} of ${count}`)
  }

  function handleShuffle() {
    if (shufflePhase) return
    setLiftedSrc(null)
    setAnnouncement('Snapshots shuffled')
    shuffle()
  }

  function poseFor(index) {
    if (shufflePhase === 'gather') return PILE_POSE
    if (!drag) return cardPose(index, count, liftedIndex, shouldReduceMotion, tier)
    if (index === drag.from) return heldPose(index, count, tier)
    // The rest of the deck closes the old gap and opens one where the card would land.
    return cardPose(indexAfterMove(index, drag.from, drag.to), count, drag.to, shouldReduceMotion, tier)
  }

  function dragFor(index, src) {
    return {
      limit: (offset) => limitDrag(offset, centers[index], deckWidthRef.current),
      onStart: () => {
        deckWidthRef.current = deckRef.current.offsetWidth
        setLiftedSrc(src)
        setDrag({ from: index, to: index })
      },
      onMove: (x) => {
        const to = nearestSlot(centers[index] + x, centers)
        setDrag((current) => (current && current.to !== to ? { ...current, to } : current))
      },
      onEnd: ({ x, isCancelled }) => {
        setDrag(null)
        // A dropped card stays lifted, ready to be opened or picked up again.
        if (isCancelled) setLiftedSrc(null)
        else moveCard(index, nearestSlot(centers[index] + x, centers))
      },
    }
  }

  return (
    <>
      <p className="sr-only">Press Shift with the left or right arrow key to move the focused photo.</p>
      <ul
        ref={deckRef}
        aria-label="Snapshots"
        // The order is about to change under the pointer.
        inert={shufflePhase !== null}
        className="relative flex h-72 w-full items-center justify-center sm:h-88 md:h-96 lg:pointer-fine:h-88"
        onPointerLeave={(event) => event.pointerType === 'mouse' && setLiftedSrc(null)}
      >
        {images.map((image, index) => (
          <DeckCard
            key={image.src}
            image={image}
            pose={poseFor(index)}
            zIndex={index === liftedIndex ? count + 1 : index + 1}
            delay={isStaggered ? index * STAGGER_SECONDS : 0}
            isLifted={index === liftedIndex}
            isDragging={drag?.from === index}
            hasEnteredView={hasEnteredView}
            onPoseSettled={index === count - 1 && hasEnteredView ? completeIntro : undefined}
            onLift={({ isTap = false } = {}) => {
              setLiftedSrc(image.src)
              if (isTap) setAnnouncement(`${image.alt}: lifted. Tap again to open.`)
            }}
            onDrop={() => setLiftedSrc((current) => (current === image.src ? null : current))}
            onOpen={() => onOpen(image.src)}
            onMoveBy={(step) => !shufflePhase && moveCard(index, index + step)}
            drag={dragFor(index, image.src)}
          />
        ))}
      </ul>

      {count > 1 && (
        <div className="relative mt-4 flex justify-center">
          <ShuffleButton onShuffle={handleShuffle} />
        </div>
      )}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  )
}
