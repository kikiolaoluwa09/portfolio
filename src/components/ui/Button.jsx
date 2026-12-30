import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { useLiquidHover } from '../../hooks/useLiquidHover'
import { useRipple } from '../../hooks/useRipple'
import { cn } from '../../lib/cn'
import { mergeRefs } from '../../lib/mergeRefs'
import Ripples from './Ripples'

const variantClasses = {
  primary:
    'overflow-hidden rounded-full bg-accent font-semibold text-white shadow-lg shadow-accent/35 transition-colors duration-150 hover:bg-[#0b72d9]',
  surface:
    'rounded-full border border-line bg-mist text-ink transition-colors duration-150 hover:bg-mist-strong dark:border-transparent dark:bg-surface dark:text-gray-100 dark:hover:bg-surface-hover',
  ghost:
    'rounded-xl text-ink-muted transition-colors duration-150 hover:text-ink dark:text-gray-100 dark:hover:text-white',
  icon:
    'items-center justify-center rounded-full transition-colors duration-150',
}

const sizeClasses = {
  sm: 'px-2 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm',
  md: 'px-4 py-2',
  lg: 'px-5 py-2.5',
  xl: 'items-center px-7 py-3',
  icon: 'p-2',
}

const defaultSize = { primary: 'xl', surface: 'lg', ghost: 'md', icon: 'icon' }

// The icon springs a little on hover (ease-jelly overshoots). Tailwind v4 only applies
// hover: on hover-capable devices, so touch taps don't leave it stuck; active: gives touch the
// same spring while pressed.
const iconClass =
  'inline-flex transition-transform duration-300 ease-jelly group-hover/button:-rotate-8 group-hover/button:scale-115 group-active/button:-rotate-8 group-active/button:scale-115 motion-reduce:transition-none motion-reduce:transform-none'

// A band of light that crosses the main button as the pointer arrives or presses.
const glintClass =
  'pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 group-hover/button:translate-x-[600%] group-hover/button:transition-transform group-hover/button:duration-700 group-hover/button:ease-out group-active/button:translate-x-[600%] group-active/button:transition-transform group-active/button:duration-700 motion-reduce:hidden'

const POINTER_EVENTS = ['onPointerEnter', 'onPointerMove', 'onPointerLeave', 'onPointerDown', 'onPointerUp', 'onPointerCancel']

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 * `external` opens links in a new tab with safe rel attributes.
 * Every button has the water-like hover and press response from `useLiquidHover`, so the
 * transform belongs to framer-motion: don't add CSS `scale`/`translate` utilities to it.
 * Pressing also sends a water ripple out from the press point, and the icon springs on hover.
 */
export default function Button({
  ref,
  href,
  external = false,
  variant = 'surface',
  size = defaultSize[variant],
  icon,
  className,
  style,
  children,
  ...props
}) {
  const liquid = useLiquidHover()
  const ripple = useRipple()
  const mergedRef = useMemo(() => mergeRefs(ref, liquid.triggerRef), [ref, liquid.triggerRef])

  // Run the caller's pointer handlers as well as the liquid ones.
  const pointerHandlers = Object.fromEntries(
    POINTER_EVENTS.map((name) => [
      name,
      (event) => {
        props[name]?.(event)
        liquid.handlers[name]?.(event)
        if (name === 'onPointerDown') ripple.spawn(event)
      },
    ]),
  )

  const classes = cn(
    'group/button relative inline-flex cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-sky-400/80',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )
  const externalProps = href && external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const elementProps = href ? { href, ...externalProps } : { type: 'button' }

  const Element = href ? motion.a : motion.button

  return (
    <Element
      ref={mergedRef}
      className={classes}
      style={{ ...liquid.triggerStyle, ...style }}
      {...elementProps}
      {...props}
      {...pointerHandlers}
    >
      {variant === 'primary' && <span aria-hidden="true" className={glintClass} />}
      <Ripples ripples={ripple.ripples} onDone={ripple.remove} />
      <span className="relative flex items-center justify-center gap-2">
        {icon && <span className={iconClass}>{icon}</span>}
        {children}
      </span>
    </Element>
  )
}
