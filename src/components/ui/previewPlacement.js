// Keep in sync with the card wrapper's `w-80 max-w-[calc(100vw-2rem)]` in HoverPreview.
const CARD_WIDTH = 320
const SCREEN_GUTTER = 16
// Room the tallest card (LinkedIn / X) needs, and the strip the fixed navbar covers.
const CARD_MAX_HEIGHT = 330
const NAVBAR_CLEARANCE = 76

/**
 * Where a preview card goes around its trigger: centred on it but shifted to stay on screen, and
 * above it unless only the space below fits better (e.g. a short landscape phone).
 *
 * @param {DOMRect} trigger  bounds in viewport coordinates
 * @param {{ width: number, height: number }} viewport
 * @returns {{ side: 'top' | 'bottom', shift: number }} `shift` is px to the right of centred
 */
export function previewPlacement(trigger, viewport) {
  const width = Math.min(CARD_WIDTH, viewport.width - SCREEN_GUTTER * 2)
  const centeredLeft = trigger.left + trigger.width / 2 - width / 2
  const maxLeft = viewport.width - SCREEN_GUTTER - width
  const left = Math.max(SCREEN_GUTTER, Math.min(maxLeft, centeredLeft))

  const spaceAbove = trigger.top - NAVBAR_CLEARANCE
  const spaceBelow = viewport.height - trigger.bottom
  const side = spaceAbove < CARD_MAX_HEIGHT && spaceBelow > spaceAbove ? 'bottom' : 'top'

  return { side, shift: left - centeredLeft }
}
