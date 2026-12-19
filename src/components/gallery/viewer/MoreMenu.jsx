import { IoArrowUndoOutline, IoLink, IoPlayOutline, IoTrashOutline } from 'react-icons/io5'
import PopoverMenu, { MenuItem } from './PopoverMenu'

const iconClass = 'size-5.5'

/**
 * The More button's menu.
 *
 * @param {{ canPlay: boolean, hasEffect: boolean, onPlay: () => void, onCopyLink: () => void,
 *   onResetEffect: () => void, onDelete: () => void, onClose: () => void }} props
 */
export default function MoreMenu({ canPlay, hasEffect, onPlay, onCopyLink, onResetEffect, onDelete, onClose }) {
  return (
    <PopoverMenu
      id="photo-more-menu"
      label="More options"
      onClose={onClose}
      className="top-30 right-4 origin-top-right"
    >
      <MenuItem disabled={!canPlay} onSelect={onPlay} icon={<IoPlayOutline aria-hidden="true" className={iconClass} />}>
        Slideshow
      </MenuItem>
      <MenuItem onSelect={onCopyLink} icon={<IoLink aria-hidden="true" className={iconClass} />}>
        Copy link
      </MenuItem>
      <MenuItem
        disabled={!hasEffect}
        onSelect={onResetEffect}
        icon={<IoArrowUndoOutline aria-hidden="true" className={iconClass} />}
      >
        Remove filter
      </MenuItem>
      <div role="separator" className="mx-3 my-1 h-px bg-gray-900/10 dark:bg-white/15" />
      <MenuItem isDestructive onSelect={onDelete} icon={<IoTrashOutline aria-hidden="true" className={iconClass} />}>
        Delete photo
      </MenuItem>
    </PopoverMenu>
  )
}
