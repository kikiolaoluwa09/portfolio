import { PHOTO_EFFECTS } from './photoEffects'
import PopoverMenu, { MenuItem } from './PopoverMenu'

/**
 * Filter choices, each shown on a tiny copy of the photo. Grows out of the toolbar's Filters
 * button and stays open, so filters can be compared.
 *
 * @param {{ image: { src: string }, selectedEffect: string, onSelect: (effect: string) => void,
 *   onClose: () => void }} props
 */
export default function EffectsMenu({ image, selectedEffect, onSelect, onClose }) {
  return (
    <PopoverMenu
      id="photo-effects-menu"
      label="Photo filters"
      onClose={onClose}
      className="right-16 bottom-22 origin-[68%_100%]"
    >
      {PHOTO_EFFECTS.map(({ id, label, filter }) => (
        <MenuItem
          key={id}
          isChecked={id === selectedEffect}
          onSelect={() => onSelect(id)}
          icon={<img src={image.src} alt="" style={{ filter }} className="size-6 rounded-full object-cover" />}
        >
          {label}
        </MenuItem>
      ))}
    </PopoverMenu>
  )
}
