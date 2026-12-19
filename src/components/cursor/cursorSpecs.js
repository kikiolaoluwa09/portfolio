// Each cursor's `hotspot` is the exact click point (top-left, like a normal arrow) and `emitter`
// is where its trail comes out, both in px within a `size`×`size` box. Update them with the art.
export const ASTRONAUT = { size: 56, hotspot: [5, 4.5], emitter: [43, 50] }
export const PAPER_PLANE = { size: 32, hotspot: [2, 2], emitter: [17, 20] }

/** Furthest the cursor leans while moving fast. */
export const MAX_TILT_DEG = 20
