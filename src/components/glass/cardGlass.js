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

/**
 * Glass for the panes that pop up when asked for: the hover previews and the detail previews. It
 * bends harder at the edge, with a faint colour fringe, and has a brighter rim, so the pane stands
 * out while its middle stays clear. One is open at a time, so it can afford that and keeps bending
 * on weak devices. Pair it with `PREVIEW_GLASS_CLASS`.
 */
export const PREVIEW_GLASS = {
  radius: 16,
  strength: 'strong',
  bezel: 30,
  thickness: 42,
  ior: 1.55,
  keepsRefraction: true,
}

export const PREVIEW_GLASS_CLASS = 'liquid-glass-vivid overflow-hidden'

/**
 * For glass that holds text: a little white keeps it readable while the glass stays clear. White in
 * both themes, because glass is never darkened (except the navbar) and never blurred.
 */
export const GLASS_TINT_CLASS = 'bg-white/20 dark:bg-white/8'
