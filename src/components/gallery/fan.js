// Geometry for the fanned photo deck. Offsets are in px / degrees.
const MAX_DROP_Y = 20

// Hover choreography
const LIFT_Y = 22
const LIFT_SCALE = 1.07
const LIFT_ROTATE_FACTOR = 0.35
const NEIGHBOUR_TILT = 1.5
const NEIGHBOUR_SCALE = 0.98

// A card in the hand: upright and a little closer to the viewer than a lifted one.
const HELD_SCALE = 1.1
// How far a dragged card may travel above or below the deck, and how much of any extra finger
// movement still gets through (a rubber band, so it can't be lost off screen).
const DRAG_LIMIT_Y = 110
const DRAG_ELASTICITY = 0.2

/**
 * @typedef {object} DeckTier
 * @property {string} [query]        media query; tiers are checked in order, the last has none
 * @property {number} cardHeight     matches the card's height class in DeckCard at this width
 * @property {number} minRotate      outermost angle for a deck of only a few cards
 * @property {number} maxRotate      outermost angle for a full deck
 * @property {number} rotatePerCard  angle between neighbours; with 15 cards `maxRotate` is only
 *   reached when this is at least `maxRotate / 7`
 * @property {number} spreadX        outermost horizontal offset
 * @property {number} neighbourPush  how far neighbours part around a lifted card
 */

/**
 * Fan shape per screen. Phones and tablets open wider than a desktop; each angle is about the
 * most that fits at the narrowest width in its range. Widths are in rem to match Tailwind's
 * breakpoints, which also set the card size. The desktop tier needs a mouse, so a landscape
 * iPad still gets the tablet fan.
 *
 * @type {DeckTier[]}
 */
export const DECK_TIERS = [
  { query: '(width < 22.5rem)', cardHeight: 176, minRotate: 8, maxRotate: 22, rotatePerCard: 5, spreadX: 20, neighbourPush: 8 },
  { query: '(width < 30rem)', cardHeight: 176, minRotate: 8, maxRotate: 28, rotatePerCard: 5, spreadX: 28, neighbourPush: 10 },
  { query: '(width < 40rem)', cardHeight: 176, minRotate: 14, maxRotate: 40, rotatePerCard: 7, spreadX: 64, neighbourPush: 12 },
  { query: '(width < 48rem)', cardHeight: 256, minRotate: 14, maxRotate: 38, rotatePerCard: 7, spreadX: 64, neighbourPush: 16 },
  { query: '(width >= 64rem) and (pointer: fine)', cardHeight: 288, minRotate: 14, maxRotate: 42, rotatePerCard: 5, spreadX: 64, neighbourPush: 16 },
  { cardHeight: 288, minRotate: 14, maxRotate: 46, rotatePerCard: 7, spreadX: 64, neighbourPush: 16 },
]

const toRadians = (degrees) => (degrees * Math.PI) / 180

/** Resting pose of card `index` in a deck of `count`, spread evenly along an arc. */
export function restingPose(index, count, tier) {
  // t runs from -1 (left edge) to 1 (right edge); a single card sits centred.
  const t = count > 1 ? (index / (count - 1)) * 2 - 1 : 0
  const fullRotate = ((count - 1) * tier.rotatePerCard) / 2
  const rotate = Math.min(tier.maxRotate, Math.max(tier.minRotate, fullRotate))
  return {
    x: t * tier.spreadX,
    y: t * t * MAX_DROP_Y,
    rotate: t * rotate,
    scale: 1,
  }
}

/**
 * Pose of a card given which card (if any) is lifted: the lifted card rises and
 * straightens, and its neighbours part around it (closer ones move further).
 */
export function cardPose(index, count, liftedIndex, reduceMotion, tier) {
  const rest = restingPose(index, count, tier)
  if (reduceMotion || liftedIndex === null) return rest

  if (index === liftedIndex) {
    return {
      x: rest.x,
      y: rest.y - LIFT_Y,
      rotate: rest.rotate * LIFT_ROTATE_FACTOR,
      scale: LIFT_SCALE,
    }
  }

  const direction = index < liftedIndex ? -1 : 1
  const distance = Math.abs(index - liftedIndex)
  return {
    x: rest.x + (direction * tier.neighbourPush) / distance,
    y: rest.y,
    rotate: rest.rotate + direction * NEIGHBOUR_TILT,
    scale: NEIGHBOUR_SCALE,
  }
}

/**
 * Pose of the card being dragged. It stands upright about its own centre: cards pivot on their
 * bottom edge, so without the offset an outer card would swing out from under the finger.
 */
export function heldPose(index, count, tier) {
  const rest = restingPose(index, count, tier)
  const half = tier.cardHeight / 2
  const angle = toRadians(rest.rotate)
  return {
    x: rest.x + half * Math.sin(angle),
    y: rest.y + half * (1 - Math.cos(angle)),
    rotate: 0,
    scale: HELD_SCALE,
  }
}

/** Horizontal centre of each slot's card, relative to the middle of the deck. */
export function slotCenters(count, tier) {
  return Array.from({ length: count }, (_, index) => heldPose(index, count, tier).x)
}

/** Index of the slot whose centre is closest to `x`. */
export function nearestSlot(x, centers) {
  return centers.reduce(
    (best, center, index) => (Math.abs(center - x) < Math.abs(centers[best] - x) ? index : best),
    0,
  )
}

/** Copy of `list` with the item at `from` moved to `to`. */
export function moveItem(list, from, to) {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

/** Where card `index` sits while the card at `from` is dragged over slot `to`. */
export function indexAfterMove(index, from, to) {
  if (index === from) return to
  if (from < index && index <= to) return index - 1
  if (to <= index && index < from) return index + 1
  return index
}

/** Shuffled copy of `list`, never in the same order (unless it has fewer than two items). */
export function shuffleItems(list) {
  const next = [...list]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next.some((item, index) => item !== list[index]) ? next : moveItem(next, 0, next.length - 1)
}

/** `value` within `limit` either side of `origin`; movement past it is damped, not stopped. */
function rubberBand(value, origin, limit) {
  const position = origin + value
  const clamped = Math.max(-limit, Math.min(limit, position))
  return clamped + (position - clamped) * DRAG_ELASTICITY - origin
}

/** Keeps a drag offset near the deck. `originX` is the card's slot centre. */
export function limitDrag({ x, y }, originX, deckWidth) {
  return { x: rubberBand(x, originX, deckWidth / 2), y: rubberBand(y, 0, DRAG_LIMIT_Y) }
}
