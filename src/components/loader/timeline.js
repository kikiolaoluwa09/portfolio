// Timing and easing shared by the loader's parts. Times are in seconds.

/** Quickest the phone may be built, so its layers can be seen landing on a cached visit. */
export const MIN_BUILD_S = 3.6

/** After everything has loaded: the screen lights, the phone turns, then it bursts into the name. */
export const FINALE = {
  light: [0, 0.35],
  turn: [0.1, 0.95],
  dissolve: [0.95, 1.3],
  form: [0.9, 2.2],
  fly: [2.55, 3.55],
}

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const mix = (from, to, t) => from + (to - from) * t
/** Where `value` is between `from` and `to`, 0..1. */
export const span = (value, from, to) => clamp((value - from) / (to - from))
export const smooth = (t) => t * t * (3 - 2 * t)
/** Slow start, slow end, flatter at both than `smooth`. */
export const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10)
/** Drops, dips slightly too far, settles. */
export const land = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
