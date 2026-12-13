import { useState } from 'react'
import { cn } from '../../lib/cn'

/**
 * Profile header image. Falls back to a neutral gradient when there's no image yet or a
 * hot-linked one stops resolving (e.g. after the X header is changed).
 */
export default function ProfileBanner({ src, className }) {
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <div
      className={cn(
        'w-full overflow-hidden bg-linear-to-br from-slate-300 via-slate-200 to-slate-400 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900',
        className,
      )}
    >
      {src && !hasFailed && (
        <img
          src={src}
          alt=""
          decoding="async"
          onError={() => setHasFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  )
}
