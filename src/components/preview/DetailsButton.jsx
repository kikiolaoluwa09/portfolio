import { Maximize2 } from 'lucide-react'
import Button from '../ui/Button'

/** The card's real control for opening its preview. `subject` names it for screen readers. */
export default function DetailsButton({ subject, onClick }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label={`Details: ${subject}`}
      className="items-center whitespace-nowrap pointer-coarse:min-h-11"
      icon={<Maximize2 aria-hidden="true" size={14} />}
    >
      Details
    </Button>
  )
}
