// Geometry for the fanned photo deck. Offsets are in px / degrees.
const MIN_DECK_ROTATE = 14
const MAX_DECK_ROTATE = 42
const COMPACT_MIN_DECK_ROTATE = 8
const COMPACT_MAX_DECK_ROTATE = 18
const ROTATE_PER_CARD = 5
const MAX_SPREAD_X = 64
const COMPACT_MAX_SPREAD_X = 28
const MAX_DROP_Y = 20

// Hover choreography
const LIFT_Y = 22
const LIFT_SCALE = 1.07
const LIFT_ROTATE_FACTOR = 0.35
const NEIGHBOUR_PUSH_X = 16
const NEIGHBOUR_TILT = 1.5
const NEIGHBOUR_SCALE = 0.98

/** Resting pose of card `index` in a deck of `count`, spread evenly along an arc. */
export function restingPose(index, count, compact = false) {
  // t runs from -1 (left edge) to 1 (right edge); a single card sits centred.
  const t = count > 1 ? (index / (count - 1)) * 2 - 1 : 0
  const maxRotate = Math.min(
    compact ? COMPACT_MAX_DECK_ROTATE : MAX_DECK_ROTATE,
    Math.max(
      compact ? COMPACT_MIN_DECK_ROTATE : MIN_DECK_ROTATE,
      ((count - 1) * ROTATE_PER_CARD) / 2,
    ),
  )
  return {
    x: t * (compact ? COMPACT_MAX_SPREAD_X : MAX_SPREAD_X),
    y: t * t * MAX_DROP_Y,
    rotate: t * maxRotate,
    scale: 1,
  }
}

/**
 * Pose of a card given which card (if any) is lifted: the lifted card rises and
 * straightens, and its neighbours part around it (closer ones move further).
 */
export function cardPose(index, count, liftedIndex, reduceMotion, compact = false) {
  const rest = restingPose(index, count, compact)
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
    x: rest.x + (direction * NEIGHBOUR_PUSH_X) / distance,
    y: rest.y,
    rotate: rest.rotate + direction * NEIGHBOUR_TILT,
    scale: NEIGHBOUR_SCALE,
  }
}
