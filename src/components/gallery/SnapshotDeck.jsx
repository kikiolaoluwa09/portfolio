import { useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { playCue } from '../../lib/sound'
import DeckCard from './DeckCard'
import DropSlot from './DropSlot'
import {
  cardPose,
  heldPose,
  indexAfterMove,
  landingSlot,
  limitDrag,
  magnet,
  moveItem,
  restingPose,
  slotPoint,
} from './fan'
import ShuffleButton from './ShuffleButton'
import { useDeckNudge } from './useDeckNudge'
import { useDeckShuffle } from './useDeckShuffle'
import { useDeckTier } from './useDeckTier'

const STAGGER_SECONDS = 0.035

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
  const [drag, setDrag] = useState(null) // { from, to, isDocked } | null; from and to are slots
  const [announcement, setAnnouncement] = useState('')
  const { step, shuffle } = useDeckShuffle(images, onReorder, tier)

  const count = images.length
  const points = images.map((_, index) => slotPoint(index, count, tier))
  const { isNudging, endNudge } = useDeckNudge(introComplete)
  const liftedPosition = images.findIndex((image) => image.src === liftedSrc)
  const nudgedIndex = isNudging && !step && !drag ? Math.floor(count / 2) : null
  const liftedIndex = liftedPosition === -1 ? nudgedIndex : liftedPosition
  const stagger = step ? (step.stagger ?? 0) : hasEnteredView && !introComplete ? STAGGER_SECONDS : 0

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
    playCue('slot')
    setAnnouncement(`${images[from].alt}: moved to position ${to + 1} of ${count}`)
  }

  function handleShuffle() {
    // A second finger can reach the button while the first still holds a card.
    if (drag) return
    setLiftedSrc(null)
    setAnnouncement('Snapshots shuffled')
    shuffle()
  }

  function poseFor(index) {
    if (step?.cards) return step.cards[index].pose
    if (!drag) return cardPose(index, count, liftedIndex, shouldReduceMotion, tier)
    const { from, to, isDocked } = drag
    if (index === from) return heldPose(from, isDocked ? to : null, count, tier)
    // The rest of the deck closes the old gap, and parts where a card in the magnet would land.
    return cardPose(indexAfterMove(index, from, to), count, isDocked ? to : null, shouldReduceMotion, tier)
  }

  function dragFor(index, src) {
    return {
      onStart: () => {
        deckWidthRef.current = deckRef.current.offsetWidth
        setLiftedSrc(src)
        setDrag({ from: index, to: index, isDocked: true })
        playCue('pickUp')
      },
      onMove: (finger) => {
        const offset = limitDrag(finger, points[index].x, deckWidthRef.current)
        const { to, isDocked, pull } = magnet(offset, index, drag?.to ?? index, points, tier)
        if (isDocked && drag && drag.to !== to) playCue('slot')
        setDrag((current) =>
          current && (current.to !== to || current.isDocked !== isDocked) ? { from: index, to, isDocked } : current,
        )
        return { offset, pull, to, isDocked }
      },
      onEnd: ({ offset, velocityX, isCancelled }) => {
        setDrag(null)
        playCue('drop')
        // Put down, not left hovering: the card snaps flush into its slot.
        setLiftedSrc(null)
        if (!isCancelled) moveCard(index, landingSlot(points[index].x + offset.x, velocityX, points, drag?.to ?? index))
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
        inert={step !== null}
        className="relative flex h-72 w-full items-center justify-center sm:h-88 md:h-96 lg:pointer-fine:h-88"
        onPointerDownCapture={endNudge}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setLiftedSrc(null)}
      >
        {images.map((image, index) => (
          <DeckCard
            key={image.src}
            image={image}
            pose={poseFor(index)}
            zIndex={index === liftedIndex ? count + 1 : (step?.cards?.[index].z ?? index) + 1}
            delay={index * stagger}
            transition={step?.cards?.[index].transition}
            isShuffling={step !== null}
            isFaceDown={step?.isFaceDown ?? false}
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
            onMoveBy={(places) => !step && moveCard(index, index + places)}
            drag={dragFor(index, image.src)}
          />
        ))}
        {drag && <DropSlot pose={restingPose(drag.to, count, tier)} zIndex={drag.to + 1} isActive={drag.isDocked} />}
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
