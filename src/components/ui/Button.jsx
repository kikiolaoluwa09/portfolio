import { cn } from '../../lib/cn'

const variantClasses = {
  surface:
    'rounded-lg bg-gray-200 text-gray-900 transition-colors duration-150 hover:bg-gray-300 dark:bg-surface dark:text-gray-100 dark:hover:bg-surface-hover',
  ghost:
    'rounded-xl text-gray-600 transition-colors duration-150 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white',
  icon:
    'items-center justify-center rounded-full transition-colors duration-150',
}

const sizeClasses = {
  sm: 'px-2 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm',
  md: 'px-4 py-2',
  lg: 'px-5 py-2.5',
  icon: 'p-2',
}

const defaultSize = { surface: 'lg', ghost: 'md', icon: 'icon' }

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 * `external` opens links in a new tab with safe rel attributes.
 */
export default function Button({
  href,
  external = false,
  variant = 'surface',
  size = defaultSize[variant],
  icon,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex cursor-pointer transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 motion-reduce:transition-none motion-reduce:active:scale-100',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )
  const externalProps = href && external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const elementProps = href ? { href, ...externalProps } : { type: 'button' }

  const content = (
    <span className="flex items-center justify-center gap-2">
      {icon}
      {children}
    </span>
  )

  const Element = href ? 'a' : 'button'

  return (
    <Element className={classes} {...elementProps} {...props}>
      {content}
    </Element>
  )
}
