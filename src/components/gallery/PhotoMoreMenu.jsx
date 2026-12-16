import LiquidGlass from '../glass/LiquidGlass'
import { screenGlassStyle } from './previewControls'

/**
 * Photos-style overflow menu with the selected image caption.
 *
 * @param {{ image: { src: string, alt: string } }} props
 */
export default function PhotoMoreMenu({ image }) {
  return (
    <div id="photo-more-menu" className="absolute inset-x-3 top-14 z-30">
      <LiquidGlass
        radius={24}
        rim={false}
        style={screenGlassStyle}
        className="ml-auto max-w-64 px-4 py-3 text-gray-900 dark:text-white"
      >
        <div className="relative z-10 min-w-0">
          <p className="truncate text-sm font-semibold">Photo options</p>
          <p className="mt-1 line-clamp-2 text-xs leading-snug text-gray-700 dark:text-gray-200">
            {image.alt}
          </p>
        </div>
      </LiquidGlass>
    </div>
  )
}
