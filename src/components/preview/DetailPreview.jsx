import { AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'
import DetailDialog from './DetailDialog'

/**
 * Preview that opens from a card while `origin` is set (see `useDetailPreview`). Render it beside
 * the card, not inside it: React passes clicks in a portal up through its React parents, and the
 * card would take them as its own. The other props are `DetailDialog`'s.
 */
export default function DetailPreview({ origin, ...props }) {
  return createPortal(
    <AnimatePresence>{origin && <DetailDialog origin={origin} {...props} />}</AnimatePresence>,
    document.body,
  )
}
