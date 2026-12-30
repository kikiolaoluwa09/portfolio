import { useCallback, useState } from 'react'
import { playCue } from '../../lib/sound'

/**
 * Opens a `DetailPreview` out of the card that was pressed. Give `openFromCard` to the card and
 * `open` to a real button inside it, which is what keyboards and screen readers use.
 *
 * `origin` is the card's centre measured from the middle of the screen, or null while closed.
 */
export function useDetailPreview() {
  const [origin, setOrigin] = useState(null)

  const open = useCallback((event) => {
    playCue('open')
    const rect = event.currentTarget.closest('article').getBoundingClientRect()
    const { clientWidth, clientHeight } = document.documentElement
    setOrigin({
      x: rect.left + rect.width / 2 - clientWidth / 2,
      y: rect.top + rect.height / 2 - clientHeight / 2,
    })
  }, [])

  const openFromCard = useCallback(
    (event) => {
      // Links and buttons on the card keep their own job, and so does selecting its text.
      if (event.target.closest('a, button') || window.getSelection()?.toString()) return
      // Gives focus somewhere sensible to return to on close.
      event.currentTarget.querySelector('[aria-haspopup="dialog"]')?.focus({ preventScroll: true })
      open(event)
    },
    [open],
  )

  const close = useCallback(() => {
    playCue('close')
    setOrigin(null)
  }, [])

  return { origin, open, openFromCard, close }
}
