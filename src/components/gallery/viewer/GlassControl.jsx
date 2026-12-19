import { cn } from '../../../lib/cn'
import LiquidGlass from '../../glass/LiquidGlass'
import Button from '../../ui/Button'
import { controlButtonClass, controlTintClass, SCREEN_GLASS } from './viewerStyles'

/** One icon button inside a `GlassControls` capsule. `label` names it for screen readers. */
export function ControlButton({ label, className, children, ...props }) {
  return (
    <Button variant="icon" size="icon" aria-label={label} className={cn(controlButtonClass, className)} {...props}>
      {children}
    </Button>
  )
}

/** Clear glass capsule for the viewer's controls: a circle around one button, a pill around more. */
export function GlassControls({ className, children }) {
  return (
    <LiquidGlass
      {...SCREEN_GLASS}
      radius="pill"
      className={cn('pointer-events-auto flex shrink-0 items-center text-gray-900 dark:text-white', className)}
    >
      <span aria-hidden="true" className={controlTintClass} />
      {children}
    </LiquidGlass>
  )
}
