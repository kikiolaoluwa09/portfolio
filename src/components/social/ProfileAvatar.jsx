import { useState } from 'react'
import { cn } from '../../lib/cn'

/** Round profile photo overlapping the banner; shows the name's initial if the image is missing. */
export default function ProfileAvatar({ src, name, className }) {
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-300 text-2xl font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200',
        className,
      )}
    >
      {src && !hasFailed ? (
        <img
          src={src}
          alt=""
          decoding="async"
          onError={() => setHasFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        name.charAt(0)
      )}
    </div>
  )
}
