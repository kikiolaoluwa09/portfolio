import { cn } from '../../../lib/cn'
import Button from '../../ui/Button'
import BottomSheet from './BottomSheet'

const actionClass = 'min-h-14 w-full text-base font-semibold'

/**
 * Asks before a photo goes, as Photos does. Cancel comes first in the DOM, so it gets focus.
 *
 * @param {{ onConfirm: () => void, onClose: () => void }} props
 */
export default function DeleteSheet({ onConfirm, onClose }) {
  return (
    <BottomSheet role="alertdialog" label="Delete this photo?" onClose={onClose}>
      <p className="text-center text-base font-semibold">Delete this photo?</p>
      <p className="mt-1 text-center text-sm text-gray-600 dark:text-gray-300">
        It comes back when you reload the page.
      </p>
      <div className="mt-5 flex flex-col-reverse gap-2">
        <Button
          variant="icon"
          size="md"
          onClick={onClose}
          className={cn(actionClass, 'bg-gray-900/8 hover:bg-gray-900/15 dark:bg-white/12 dark:hover:bg-white/20')}
        >
          Cancel
        </Button>
        <Button
          variant="icon"
          size="md"
          onClick={onConfirm}
          className={cn(actionClass, 'bg-red-600 text-white hover:bg-red-700')}
        >
          Delete photo
        </Button>
      </div>
    </BottomSheet>
  )
}
