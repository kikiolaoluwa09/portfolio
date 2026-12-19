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

// Movement before a press counts as a drag. Sideways touches need a little more, and must be
// clearly sideways, so a slightly slanted scroll isn't mistaken for a drag.
const DRAG_START_PX = 5
const SWIPE_START_PX = 9

const RETURN_SPRING = { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 }
// The card swings with its own speed, like a photo held by the top.
const SWING_SPRING = { stiffness: 200, damping: 18 }
const SWING_PER_PX_S = 0.012
const MAX_SWING_DEG = 12

/**
 * Picks a deck card up and lets it follow the pointer: mouse press and move, a sideways touch
 * swipe, or touch and hold and then any direction. Vertical swipes are left to the page
 * (the element needs `touch-pan-y`).
 *
 * Spread `handlers` on the card's button (it captures the pointer, and the click a drag would
 * cause is swallowed), attach `buttonRef` to it, and put `style` on a wrapper around the fan
 * pose, so the card moves along the screen's axes whatever angle it sits at.
 *
 * This is not framer-motion's `drag`: that would measure layout for every card, and reports a
 * touch cancelled by the browser the same way as a drop.
 *
 * @param {{ buttonRef: import('react').RefObject<HTMLButtonElement>, onHold: () => void,
 *   onStart: () => void, limit: (offset: { x: number, y: number }) => { x: number, y: number },
 *   onMove: (x: number) => void, onEnd: (result: { x: number, isCancelled: boolean }) => void }} options
 *   `x` is the card's offset from its slot. `limit` keeps the offset near the deck.
 */
export function useDeckDrag({ buttonRef, onHold, onStart, limit, onMove, onEnd }) {
  const shouldReduceMotion = useReducedMotion()
  const gestureRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const velocityX = useVelocity(x)
  const swing = useSpring(
    useTransform(velocityX, (value) =>
      Math.max(-MAX_SWING_DEG, Math.min(MAX_SWING_DEG, value * SWING_PER_PX_S)),
    ),
    SWING_SPRING,
  )

  const longPress = useLongPress(() => {
    if (!gestureRef.current) return
    gestureRef.current.isHeld = true
    onHold()
  })

  // Once a card is in the hand the page must not scroll under it. Only a non-passive listener
  // can stop that, and React's touch listeners are passive.
  useEffect(() => {
    const button = buttonRef.current
    const handleTouchMove = (event) => {
      const gesture = gestureRef.current
      if ((gesture?.isHeld || gesture?.isDragging) && event.cancelable) event.preventDefault()
    }
    button.addEventListener('touchmove', handleTouchMove, { passive: false })
    return () => button.removeEventListener('touchmove', handleTouchMove)
  }, [buttonRef])

  useEffect(
    () => () => {
      x.stop()
      y.stop()
    },
    [x, y],
  )

  function settle() {
    const transition = shouldReduceMotion ? { duration: 0 } : RETURN_SPRING
    animate(x, 0, transition)
    animate(y, 0, transition)
  }

  function finish(isCancelled) {
    const gesture = gestureRef.current
    gestureRef.current = null
    if (!gesture?.isDragging) return
    onEnd({ x: x.get(), isCancelled })
    settle()
  }

  function shouldStart(gesture, event) {
    const dx = event.clientX - gesture.pressX
    const dy = event.clientY - gesture.pressY
    if (event.pointerType === 'mouse' || gesture.isHeld) return Math.hypot(dx, dy) > DRAG_START_PX
    return Math.abs(dx) > SWIPE_START_PX && Math.abs(dx) > Math.abs(dy)
  }

  function startDrag(gesture, event) {
    // Catch the card wherever it is, even mid-spring, and measure from here so it doesn't jump.
    x.stop()
    y.stop()
    gesture.isDragging = true
    gesture.originX = event.pageX - x.get()
    gesture.originY = event.pageY - y.get()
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
        isHeld: false,
        isDragging: false,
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
      const offset = limit({ x: event.pageX - gesture.originX, y: event.pageY - gesture.originY })
      x.set(offset.x)
      y.set(offset.y)
      onMove(offset.x)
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
