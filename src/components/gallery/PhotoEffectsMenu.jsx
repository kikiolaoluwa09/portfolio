import { Check } from 'lucide-react'
import LiquidGlass from '../glass/LiquidGlass'
import Button from '../ui/Button'
import { PHOTO_EFFECTS } from './photoEffects'
import { screenGlassStyle } from './previewControls'

/**
 * Compact photo filter picker that previews actual CSS filters on the selected image.
 *
 * @param {{ selectedEffect: string, onSelect: (effect: string) => void }} props
 */
export default function PhotoEffectsMenu({ selectedEffect, onSelect }) {
  return (
    <div id="photo-effects-menu" className="absolute inset-x-3 top-14 z-30 max-w-64">
      <LiquidGlass
        radius={24}
        rim={false}
        style={screenGlassStyle}
        className="px-3 py-3 text-gray-900 dark:text-white"
      >
        <div className="relative z-10">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Photo filters
          </p>
          <div role="group" aria-label="Photo filters" className="flex flex-col gap-1">
            {PHOTO_EFFECTS.map((effect) => {
              const isSelected = selectedEffect === effect.id

              return (
                <Button
                  key={effect.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelect(effect.id)}
                  aria-pressed={isSelected}
                  className="h-10 w-full justify-start rounded-2xl px-2 text-sm"
                >
                  <span className="flex w-full items-center justify-between">
                    {effect.label}
                    {isSelected && <Check aria-hidden="true" size={16} />}
                  </span>
                </Button>
              )
            })}
          </div>
        </div>
      </LiquidGlass>
    </div>
  )
}
