import { useState } from 'react'
import { currently } from '../../config/site'

/** A small pill with one line about what I'm up to, picked at random on each visit. */
export default function CurrentlyLine() {
  const [index] = useState(() => Math.floor(Math.random() * currently.length))
  const { emoji, text } = currently[index]

  return (
    <p className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-mist px-3.5 py-1.5 text-sm text-ink dark:border-transparent dark:bg-white/10 dark:text-gray-200">
      <span aria-hidden="true">{emoji}</span>
      <span>
        <span className="font-semibold">Currently:</span> {text}
      </span>
    </p>
  )
}
