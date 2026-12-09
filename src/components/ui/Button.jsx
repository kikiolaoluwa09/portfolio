import { cn } from '../../lib/cn'

const variantClasses = {
  surface:
    'rounded-lg bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-surface dark:text-gray-100 dark:hover:bg-surface-hover',
  ghost: 'rounded-xl text-gray-600 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white',
  icon: 'items-center justify-center rounded-full',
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
    'relative inline-flex transition-colors duration-150',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

  const content = (
    <span className="relative flex items-center justify-center gap-2">
      {icon}
      {children}
    </span>
  )

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
