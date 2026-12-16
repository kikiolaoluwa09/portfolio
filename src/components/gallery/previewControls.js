// Shared by the pieces of the Photos-style viewer.

// Compact toolbar buttons stay dark over the light footer in both themes.
export const screenButtonClass =
  'h-8 w-8 max-[359px]:h-7 max-[359px]:w-7 text-gray-900 hover:bg-gray-900/8 sm:h-10 sm:w-10'

export const screenGlassStyle = {
  '--glass-tint': 'transparent',
  '--glass-edge': 'transparent',
  '--glass-inner-top': 0.35,
  '--glass-inner-bottom': 0.08,
  '--glass-inner-glow': 0,
  '--glass-rim': 0,
  '--glass-sheen': 0.1,
}

// Arrows beside the phone, over the dimmed page, so they are light in both themes.
export const stageButtonClass = 'h-11 w-11 bg-white/15 text-white hover:bg-white/25'

// Control icons spring toward their meaning on hover (ease-jelly overshoots).
export const springIconClass =
  'transition-transform duration-300 ease-jelly motion-reduce:transition-none motion-reduce:transform-none'

// Panels glide in on a near-critically-damped spring; exits are quicker than entrances.
export const SHEET_SPRING = { type: 'spring', stiffness: 380, damping: 30 }
export const SHEET_EXIT = { duration: 0.14, ease: [0.4, 0, 1, 1] }
