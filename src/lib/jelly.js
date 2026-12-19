// Entrance motion shared by Reveal and the Hero: content lands like a drop of gel. It starts
// slightly narrow and tall, then underdamped springs overshoot into a brief squash (wide and
// short) before settling. X and Y use different stiffness so they wobble out of phase.
// Opacity is a plain tween that always ends at 1: glass inside must not keep a translucent
// ancestor at rest (see CLAUDE.md, Glass).

export const JELLY_HIDDEN = { opacity: 0, y: 24, scaleX: 0.94, scaleY: 1.06 }
export const JELLY_SHOWN = { opacity: 1, y: 0, scaleX: 1, scaleY: 1 }

const RISE = { type: 'spring', stiffness: 240, damping: 20, mass: 0.9 }
// Damping ratio ~0.4: one clear overshoot and a quick settle. Lower reads jittery and keeps
// many elements animating for over a second.
const WOBBLE_X = { type: 'spring', stiffness: 320, damping: 15 }
const WOBBLE_Y = { type: 'spring', stiffness: 260, damping: 14 }
const FADE = { duration: 0.3, ease: 'easeOut' }

/** Per-property transition for a jelly entrance starting after `delay` seconds. */
export function jellyTransition(delay = 0) {
  return {
    y: { ...RISE, delay },
    rotate: { ...RISE, delay },
    scaleX: { ...WOBBLE_X, delay },
    scaleY: { ...WOBBLE_Y, delay },
    opacity: { ...FADE, delay },
  }
}

// Pop in / pop out for elements that enter and leave a scrolling container (the tech marquee).
// They grow from a small bubble with an out-of-phase wobble, and leave faster than they arrive:
// a quick accelerating shrink, like a bubble bursting back into the surface.
const POP_X = { type: 'spring', stiffness: 420, damping: 14 }
const POP_Y = { type: 'spring', stiffness: 340, damping: 12 }
const POP_FADE_IN = { duration: 0.2, ease: 'easeOut' }
const POP_OUT = { duration: 0.18, ease: [0.4, 0, 1, 1] }

/** Variants for `initial="hidden" whileInView="shown"` with `viewport={{ once: false }}`. */
export const popVariants = {
  hidden: { opacity: 0, scaleX: 0.55, scaleY: 0.7, transition: POP_OUT },
  shown: {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    transition: { scaleX: POP_X, scaleY: POP_Y, opacity: POP_FADE_IN },
  },
}

/** Parent of a list whose items use `popVariants`: they bubble in one after another. */
export const popListVariants = {
  hidden: {},
  shown: { transition: { delayChildren: 0.15, staggerChildren: 0.05 } },
}
