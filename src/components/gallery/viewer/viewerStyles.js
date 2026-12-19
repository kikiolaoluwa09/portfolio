import { CARD_GLASS } from '../../glass/cardGlass'

// Shared by the pieces of the Photos-style viewer. Sizes inside the phone are iPhone points: there
// one Tailwind spacing step is 4pt (see `.phone-device` in index.css), so `size-12` is 48pt.

/** The hover cards' glass, for the phone's buttons, menus and sheets. Pass `radius` after spreading it. */
export const SCREEN_GLASS = CARD_GLASS

// As on the hover cards, a tint over the glass keeps what is on it readable over any photo. Buttons
// hold only bold icons, so they can be clearer than menus and sheets. Render it as the first child.
export const controlTintClass = 'pointer-events-none absolute inset-0 rounded-[inherit] bg-white/40 dark:bg-surface/55'
export const panelTintClass = 'pointer-events-none absolute inset-0 rounded-[inherit] bg-white/65 dark:bg-surface/70'

// `after` widens the touch area past the drawn circle without changing how it looks.
export const controlButtonClass =
  'size-12 after:absolute after:-inset-1.5 hover:bg-gray-900/6 dark:hover:bg-white/10'

export const controlIconClass = 'size-6'

// Arrows beside the phone, over the dimmed page, so they are light in both themes.
export const stageButtonClass = 'h-11 w-11 bg-white/15 text-white hover:bg-white/25'

// Control icons spring toward their meaning on hover (ease-jelly overshoots).
export const springIconClass =
  'transition-transform duration-300 ease-jelly motion-reduce:transition-none motion-reduce:transform-none'

// Panels glide in on a near-critically-damped spring; exits are quicker than entrances.
export const SHEET_SPRING = { type: 'spring', stiffness: 380, damping: 34 }
export const SHEET_EXIT = { duration: 0.2, ease: [0.4, 0, 1, 1] }
