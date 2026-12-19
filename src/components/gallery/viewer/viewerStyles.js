// Shared by the pieces of the Photos-style viewer. Sizes inside the phone are iPhone points: there
// one Tailwind spacing step is 4pt (see `.phone-device` in index.css), so `size-12` is 48pt.

/** Props for every glass surface on the screen: one filter pass each and no white rim. */
export const SCREEN_GLASS = { rim: false, aberration: false }

// Clear enough to bend the photo behind, tinted enough for its icons to read over any photo.
export const controlGlassClass =
  'text-gray-900 [--glass-tint:rgb(255_255_255/0.6)] [--glass-edge:rgb(0_0_0/0.1)] [--glass-inner-top:0.5] [--glass-inner-bottom:0.04] [--glass-inner-glow:0.2] [--glass-drop:0.25] [--glass-sheen:0.2] dark:text-white dark:[--glass-tint:rgb(50_50_54/0.6)] dark:[--glass-edge:rgb(255_255_255/0.16)] dark:[--glass-inner-top:0.14] dark:[--glass-inner-bottom:0.2] dark:[--glass-sheen:0.06]'

// Menus hold text, so they are closer to solid.
export const menuGlassClass =
  'text-gray-900 [--glass-tint:rgb(250_250_252/0.88)] [--glass-edge:rgb(0_0_0/0.08)] [--glass-inner-top:0.5] [--glass-inner-bottom:0.02] [--glass-inner-glow:0.2] [--glass-drop:0.45] [--glass-sheen:0.15] dark:text-white dark:[--glass-tint:rgb(40_40_44/0.9)] dark:[--glass-edge:rgb(255_255_255/0.14)] dark:[--glass-inner-top:0.12] dark:[--glass-inner-bottom:0.2] dark:[--glass-sheen:0.04]'

// `after` widens the touch area past the drawn circle without changing how it looks.
export const controlButtonClass =
  'size-12 after:absolute after:-inset-1.5 hover:bg-gray-900/6 dark:hover:bg-white/10'

export const controlIconClass = 'size-5.5'

// Arrows beside the phone, over the dimmed page, so they are light in both themes.
export const stageButtonClass = 'h-11 w-11 bg-white/15 text-white hover:bg-white/25'

// Control icons spring toward their meaning on hover (ease-jelly overshoots).
export const springIconClass =
  'transition-transform duration-300 ease-jelly motion-reduce:transition-none motion-reduce:transform-none'

// Panels glide in on a near-critically-damped spring; exits are quicker than entrances.
export const SHEET_SPRING = { type: 'spring', stiffness: 380, damping: 34 }
export const SHEET_EXIT = { duration: 0.2, ease: [0.4, 0, 1, 1] }
