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
const DOCKED_SCALE = 1.04
// The deck attracts a dragged card within this share of a card's height, harder the closer it
// is. Below 1 the finger can still pull it free.
const MAGNET_REACH = 0.45
const MAGNET_PULL = 0.8
// A neighbouring slot takes over only once it is closer by this share of the gap between slots,
// so a card held on the border doesn't flicker between the two.
const SLOT_STICKINESS = 0.3
// A thrown card lands where this many seconds more of its speed would have carried it.
const THROW_SECONDS = 0.09
const MIN_THROW_PX_S = 350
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

/** How far a card's centre sits from its upright position when it is tilted by `angle`. */
function centerShift(angle, tier) {
  const half = tier.cardHeight / 2
  return { x: half * Math.sin(toRadians(angle)), y: half * (1 - Math.cos(toRadians(angle))) }
}

/** Centre of slot `index`'s card, relative to an upright card in the middle of the deck. */
export function slotPoint(index, count, tier) {
  const rest = restingPose(index, count, tier)
  const shift = centerShift(rest.rotate, tier)
  return { x: rest.x + shift.x, y: rest.y + shift.y }
}

/**
 * Pose of the card dragged from slot `from`. In the open it stands upright; once the magnet has
 * it (`dockedTo`), it leans to the angle of the slot it would drop into. Cards pivot on their
 * bottom edge, so the pose is offset to keep the card's centre under the finger at any angle.
 */
export function heldPose(from, dockedTo, count, tier) {
  const point = slotPoint(from, count, tier)
  const rotate = dockedTo === null ? 0 : restingPose(dockedTo, count, tier).rotate
  const shift = centerShift(rotate, tier)
  return {
    x: point.x - shift.x,
    y: point.y - shift.y,
    rotate,
    scale: dockedTo === null ? HELD_SCALE : DOCKED_SCALE,
  }
}

/** Index of the slot whose centre is horizontally closest to `x`. */
export function nearestSlot(x, points) {
  return points.reduce(
    (best, point, index) => (Math.abs(point.x - x) < Math.abs(points[best].x - x) ? index : best),
    0,
  )
}

/** Like `nearestSlot`, but favours the slot the card is `over` already. */
function stickySlot(x, points, over) {
  const nearest = nearestSlot(x, points)
  if (nearest === over || !points[over]) return nearest
  const gap = Math.abs(points[nearest].x - points[over].x) / Math.abs(nearest - over)
  const gain = Math.abs(points[over].x - x) - Math.abs(points[nearest].x - x)
  return gain > gap * SLOT_STICKINESS ? nearest : over
}

/**
 * Slot a released card goes to: the one it was `over`, or further along if it was thrown.
 * `velocityX` is in px per second.
 */
export function landingSlot(x, velocityX, points, over) {
  if (Math.abs(velocityX) < MIN_THROW_PX_S) return stickySlot(x, points, over)
  return nearestSlot(x + velocityX * THROW_SECONDS, points)
}

/**
 * The deck's pull on a card dragged by `offset` from slot `from`: which slot it would land in,
 * whether the magnet has hold of it, and how far it is drawn from the finger toward that slot.
 * `over` is the slot it was over until now.
 */
export function magnet(offset, from, over, points, tier) {
  const to = stickySlot(points[from].x + offset.x, points, over)
  const dx = points[to].x - points[from].x - offset.x
  const dy = points[to].y - points[from].y - offset.y
  const closeness = 1 - Math.hypot(dx, dy) / (tier.cardHeight * MAGNET_REACH)
  if (closeness <= 0) return { to, isDocked: false, pull: { x: 0, y: 0 } }
  // The square root makes the catch at the edge of its reach sudden, as a real magnet's is.
  const strength = MAGNET_PULL * Math.sqrt(closeness)
  return { to, isDocked: true, pull: { x: dx * strength, y: dy * strength } }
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
