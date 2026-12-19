import { useEffect, useRef } from 'react'

// Long enough that a slow tap isn't mistaken for a hold, and well under the ~500ms at which
// phones open their own link menu.
const HOLD_DELAY_MS = 250
const MOVE_TOLERANCE_PX = 10
// Browsers send the click, and some the context menu, just after the finger lifts.
const SWALLOW_AFTER_RELEASE_MS = 400
const HOLD_VIBRATION_MS = 10

/**
 * Touch and pen press-and-hold. `onHold` runs once the finger has rested for a moment; moving
 * first (a scroll) cancels it. Mouse presses are ignored.
 *
 * Attach all `handlers` to one element. After a hold they swallow the click, context menu and
 * link drag that browsers would add to it. `swallowClick` does the same for a press that became
 * some other gesture, such as a drag: call it while the pointer is still down.
 *
 * @param {() => void} onHold
 */
export function useLongPress(onHold) {
  const pressRef = useRef(null) // { x, y, timer } while waiting for the hold
  const swallowUntilRef = useRef(0) // event timestamp

  useEffect(
    () => () => {
      clearTimeout(pressRef.current?.timer)
      pressRef.current = null
    },
    [],
  )

  function cancelPress() {
    clearTimeout(pressRef.current?.timer)
    pressRef.current = null
  }

  function swallowClick() {
    swallowUntilRef.current = Infinity
  }

  function endPress(event) {
    cancelPress()
    if (swallowUntilRef.current === Infinity) {
      swallowUntilRef.current = event.timeStamp + SWALLOW_AFTER_RELEASE_MS
    }
  }

  const isSwallowing = (event) => event.timeStamp < swallowUntilRef.current

  const handlers = {
    onPointerDown(event) {
      cancelPress()
      // A second finger means a pinch, not a hold.
      if (!event.isPrimary) return
      swallowUntilRef.current = 0
      if (event.pointerType === 'mouse') return
      const timer = setTimeout(() => {
        pressRef.current = null
        swallowClick()
        // Android only; absent on iOS.
        navigator.vibrate?.(HOLD_VIBRATION_MS)
        onHold()
      }, HOLD_DELAY_MS)
      pressRef.current = { x: event.clientX, y: event.clientY, timer }
    },
    onPointerMove(event) {
      const press = pressRef.current
      if (!press || !event.isPrimary) return
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > MOVE_TOLERANCE_PX) cancelPress()
    },
    onPointerUp: endPress,
    onPointerCancel: endPress,
    onClickCapture(event) {
      if (!isSwallowing(event)) return
      swallowUntilRef.current = 0
      event.preventDefault()
      event.stopPropagation()
    },
    onContextMenu(event) {
      if (isSwallowing(event)) event.preventDefault()
    },
    onDragStart(event) {
      if (isSwallowing(event)) event.preventDefault()
    },
  }

  return { handlers, swallowClick }
}
