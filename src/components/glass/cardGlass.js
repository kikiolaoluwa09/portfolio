/**
 * The one glass recipe for cards, taken from the hover-preview cards (HoverPreview) and shared
 * by the content cards (GlassCard), so both look identical. Spread `CARD_GLASS` onto
 * `LiquidGlass` and include `CARD_GLASS_CLASS` in its className.
 *
 * Strong optics, rim and sheen, with the rim light following the mouse. One filter pass
 * (aberration off) because several cards can be on screen and moving at once.
 */
export const CARD_GLASS = { radius: 16, strength: 'strong', aberration: false }

export const CARD_GLASS_CLASS = 'overflow-hidden rounded-2xl shadow-2xl'
