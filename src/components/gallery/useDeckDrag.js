import {
  animate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useLongPress } from '../../hooks/useLongPress'

// Movement before a press counts as a drag. Fingers wobble more than a mouse during a tap.
const MOUSE_START_PX = 5
const TOUCH_START_PX = 8

// Dropped cards snap home: fast, with barely a bounce.
const SNAP_SPRING = { type: 'spring', stiffness: 520, damping: 32, mass: 0.8 }
// Softens the magnet so moving from one slot to the next feels like a click, not a jump.
const MAGNET_SPRING = { stiffness: 700, damping: 42, mass: 0.6 }
const DOCK_VIBRATION_MS = 6
const SLOT_VIBRATION_MS = 3
// The card swings with its own speed, like a photo held by the top.
const SWING_SPRING = { stiffness: 200, damping: 18 }
const SWING_PER_PX_S = 0.012
const MAX_SWING_DEG = 12

/** @typedef {{ x: number, y: number }} Offset */

/**
 * Picks a deck card up and lets it follow the pointer in any direction, the same for mouse and
 * touch. The element needs `touch-pinch-zoom` without any `touch-pan`, or the browser takes the
 * touch away to scroll the page.
 *
 * Spread `handlers` on the card's button (it captures the pointer, and the click a drag would
 * cause is swallowed), and put `style` on a wrapper around the fan pose, so the card moves along
 * the screen's axes whatever angle it sits at.
 *
 * This is not framer-motion's `drag`: that would measure layout for every card, and reports a
 * touch cancelled by the browser the same way as a drop.
 *
 * @param {{ onHold: () => void, onStart: () => void,
 *   onEnd: (result: { offset: Offset, velocityX: number, isCancelled: boolean }) => void,
 *   onMove: (offset: Offset) => { offset: Offset, pull: Offset, to: number, isDocked: boolean } }} options
 *   Offsets are from the card's own slot. `onMove` gets where the finger is and answers with how
 *   far the card may follow (`offset`), how much the deck's magnet draws it aside (`pull`) and
 *   the slot it is over (`to`).
 */
export function useDeckDrag({ onHold, onStart, onMove, onEnd }) {
  const shouldReduceMotion = useReducedMotion()
  const gestureRef = useRef(null)
  // Where the finger has taken the card, plus the magnet's pull on it.
  const handX = useMotionValue(0)
  const handY = useMotionValue(0)
  const pullX = useSpring(0, MAGNET_SPRING)
  const pullY = useSpring(0, MAGNET_SPRING)
  const x = useTransform(() => handX.get() + pullX.get())
  const y = useTransform(() => handY.get() + pullY.get())
  const velocityX = useVelocity(x)
  const swing = useSpring(
    useTransform(velocityX, (value) =>
      Math.max(-MAX_SWING_DEG, Math.min(MAX_SWING_DEG, value * SWING_PER_PX_S)),
    ),
    SWING_SPRING,
  )

  const longPress = useLongPress(onHold)

  useEffect(
    () => () => {
      handX.stop()
      handY.stop()
    },
    [handX, handY],
  )

  /** Folds the pull into the hand offset, so the card stays put while one spring takes over. */
  function releaseMagnet() {
    // Summed here because `x` and `y` only catch up on the next frame.
    handX.set(handX.get() + pullX.get())
    handY.set(handY.get() + pullY.get())
    for (const pull of [pullX, pullY]) {
      pull.jump(0)
      // A pull set earlier in this frame is still waiting to start; this replaces its target.
      pull.set(0)
    }
  }

  /** Springs home from wherever the card is, carrying on at the speed it was let go with. */
  function settle(velocity) {
    releaseMagnet()
    if (shouldReduceMotion) {
      handX.jump(0)
      handY.jump(0)
      return
    }
    animate(handX, 0, { ...SNAP_SPRING, velocity: velocity.x })
    animate(handY, 0, { ...SNAP_SPRING, velocity: velocity.y })
  }

  function finish(isCancelled) {
    const gesture = gestureRef.current
    gestureRef.current = null
    if (!gesture?.isDragging) return
    // Read first: folding the magnet's pull in would count as movement.
    const velocity = { x: handX.getVelocity(), y: handY.getVelocity() }
    onEnd({ offset: { x: handX.get(), y: handY.get() }, velocityX: velocity.x, isCancelled })
    settle(velocity)
  }

  function shouldStart(gesture, event) {
    const distance = Math.hypot(event.clientX - gesture.pressX, event.clientY - gesture.pressY)
    return distance > (event.pointerType === 'mouse' ? MOUSE_START_PX : TOUCH_START_PX)
  }

  function startDrag(gesture, event) {
    // Catch the card wherever it is, even mid-spring, and measure from here so it doesn't jump.
    handX.stop()
    handY.stop()
    releaseMagnet()
    gesture.isDragging = true
    gesture.originX = event.pageX - handX.get()
    gesture.originY = event.pageY - handY.get()
    event.currentTarget.setPointerCapture(event.pointerId)
    longPress.swallowClick()
    onStart()
  }

  const handlers = {
    onPointerDown(event) {
      longPress.handlers.onPointerDown(event)
      if (!event.isPrimary || event.button !== 0) return
      gestureRef.current = {
        pointerId: event.pointerId,
        pressX: event.clientX,
        pressY: event.clientY,
        isDragging: false,
        isClear: false,
        over: null,
      }
    },
    onPointerMove(event) {
      longPress.handlers.onPointerMove(event)
      const gesture = gestureRef.current
      if (!gesture || gesture.pointerId !== event.pointerId) return
      // The button was released somewhere the page couldn't see (e.g. outside the window).
      if (event.buttons === 0) {
        finish(true)
        return
      }
      if (!gesture.isDragging) {
        if (!shouldStart(gesture, event)) return
        startDrag(gesture, event)
      }
      const { offset, pull, to, isDocked } = onMove({
        x: event.pageX - gesture.originX,
        y: event.pageY - gesture.originY,
      })
      handX.set(offset.x)
      handY.set(offset.y)
      if (shouldReduceMotion) {
        pullX.jump(pull.x)
        pullY.jump(pull.y)
      } else {
        pullX.set(pull.x)
        pullY.set(pull.y)
      }
      // A tick as the deck catches the card again after it was pulled clear (Android only).
      // A lighter one for each slot passed.
      if (isDocked && gesture.isClear) navigator.vibrate?.(DOCK_VIBRATION_MS)
      else if (isDocked && gesture.over !== null && gesture.over !== to) navigator.vibrate?.(SLOT_VIBRATION_MS)
      gesture.isClear = !isDocked
      gesture.over = to
    },
    onPointerUp(event) {
      longPress.handlers.onPointerUp(event)
      if (gestureRef.current?.pointerId === event.pointerId) finish(false)
    },
    onPointerCancel(event) {
      longPress.handlers.onPointerCancel(event)
      if (gestureRef.current?.pointerId === event.pointerId) finish(true)
    },
    onLostPointerCapture(event) {
      // A touch starts out captured by whatever is under the finger. Taking it over in
      // `startDrag` makes that inner element lose it, which bubbles up here and isn't a let-go.
      if (event.target !== event.currentTarget) return
      if (gestureRef.current?.pointerId === event.pointerId) finish(true)
    },
    onClickCapture: longPress.handlers.onClickCapture,
    onContextMenu: longPress.handlers.onContextMenu,
  }

  return {
    handlers,
    cancelDrag: () => finish(true),
    style: { x, y, rotate: shouldReduceMotion ? 0 : swing },
  }
}
