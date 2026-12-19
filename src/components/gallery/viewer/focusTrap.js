/** Keeps Tab / Shift+Tab cycling through the usable buttons inside `container`. */
export function trapFocus(event, container) {
  const focusable = [...(container?.querySelectorAll('button:not([disabled])') ?? [])].filter(
    // Hidden ones have no boxes (the arrows beside the phone on small screens).
    (button) => !button.closest('[inert]') && button.getClientRects().length > 0,
  )
  if (!focusable.length) {
    event.preventDefault()
    return
  }
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const isOutside = !focusable.includes(document.activeElement)

  if (event.shiftKey && (isOutside || document.activeElement === first)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (isOutside || document.activeElement === last)) {
    event.preventDefault()
    first.focus()
  }
}
