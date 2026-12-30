// Each cursor's `hotspot` is the exact click point (top-left, like a normal arrow) and `emitter`
// is where its trail comes out, both in px within a `size`×`size` box. Update them with the art.
// `label` is where its tag sits, in px from the pointer.
export const ASTRONAUT = { size: 66, hotspot: [6, 5.3], emitter: [51, 59], label: [52, 50] }
export const PAPER_PLANE = { size: 40, hotspot: [2.5, 2.5], emitter: [24, 27], label: [30, 30] }

/** `data-cursor` on things that can be dragged: the cursor grabs hold while they are pressed. */
export const DRAG_LABEL = 'Drag'

/** Furthest the cursor leans while moving fast. */
export const MAX_TILT_DEG = 20
