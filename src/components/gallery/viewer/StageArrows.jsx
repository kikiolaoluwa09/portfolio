import { IoChevronBack, IoChevronForward } from 'react-icons/io5'
import { cn } from '../../../lib/cn'
import LiquidGlass from '../../glass/LiquidGlass'
import Button from '../../ui/Button'
import { SCREEN_GLASS, springIconClass, stageButtonClass } from './viewerStyles'

/**
 * Previous / next arrows beside the phone, from `sm` up (phones swipe).
 * Wrappers position them because Button is relative itself (it anchors its press ripple).
 *
 * @param {{ onNavigate: (step: -1 | 1) => void }} props
 */
export default function StageArrows({ onNavigate }) {
  return (
    <>
      <span className="absolute top-1/2 -left-16 hidden -translate-y-1/2 sm:block">
        <LiquidGlass {...SCREEN_GLASS} radius="pill" className="[--glass-tint:transparent]">
          <Button
            variant="icon"
            size="icon"
            onClick={() => onNavigate(-1)}
            aria-label="Previous photo"
            className={stageButtonClass}
          >
            <IoChevronBack
              aria-hidden="true"
              size={22}
              className={cn(springIconClass, 'group-hover/button:-translate-x-0.5')}
            />
          </Button>
        </LiquidGlass>
      </span>
      <span className="absolute top-1/2 -right-16 hidden -translate-y-1/2 sm:block">
        <LiquidGlass {...SCREEN_GLASS} radius="pill" className="[--glass-tint:transparent]">
          <Button
            variant="icon"
            size="icon"
            onClick={() => onNavigate(1)}
            aria-label="Next photo"
            className={stageButtonClass}
          >
            <IoChevronForward
              aria-hidden="true"
              size={22}
              className={cn(springIconClass, 'group-hover/button:translate-x-0.5')}
            />
          </Button>
        </LiquidGlass>
      </span>
    </>
  )
}
