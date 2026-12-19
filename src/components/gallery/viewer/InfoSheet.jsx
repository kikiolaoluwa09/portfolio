import { X } from 'lucide-react'
import { useState } from 'react'
import Button from '../../ui/Button'
import BottomSheet from './BottomSheet'

const megapixels = ({ width, height }) => `${((width * height) / 1_000_000).toFixed(1)} MP`

/**
 * Photo details, as the Info button shows them in Photos: caption, then a card of facts.
 *
 * @param {{ image: { src: string, alt: string }, index: number, count: number, effectLabel: string,
 *   onClose: () => void }} props
 */
export default function InfoSheet({ image, index, count, effectLabel, onClose }) {
  const [size, setSize] = useState(null) // { src, width, height } once measured
  const facts = [
    ['Album', `Snapshots, ${index + 1} of ${count}`],
    ['Size', size?.src === image.src ? `${size.width} × ${size.height}, ${megapixels(size)}` : '…'],
    ['Filter', effectLabel],
  ]

  const measure = ({ currentTarget: { naturalWidth, naturalHeight } }) =>
    setSize({ src: image.src, width: naturalWidth, height: naturalHeight })

  return (
    <BottomSheet label="Photo details" onClose={onClose}>
      <div className="flex items-start gap-3">
        <img
          key={image.src}
          src={image.src}
          alt=""
          draggable={false}
          onLoad={measure}
          className="size-14 shrink-0 rounded-lg object-cover"
        />
        <p aria-live="polite" className="min-w-0 flex-1 self-center text-base leading-snug font-semibold">
          {image.alt}
        </p>
        <Button
          variant="icon"
          size="icon"
          onClick={onClose}
          aria-label="Close details"
          className="size-9 shrink-0 bg-gray-900/8 after:absolute after:-inset-2.5 hover:bg-gray-900/15 dark:bg-white/12 dark:hover:bg-white/20"
        >
          <X aria-hidden="true" strokeWidth={2.5} className="size-4.5" />
        </Button>
      </div>

      <dl className="mt-4 rounded-2xl bg-white px-4 text-sm dark:bg-zinc-800">
        {facts.map(([name, value]) => (
          <div
            key={name}
            className="flex min-h-11 items-center justify-between gap-4 border-b border-gray-900/8 last:border-b-0 dark:border-white/10"
          >
            <dt className="text-gray-600 dark:text-gray-300">{name}</dt>
            <dd className="text-right tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </BottomSheet>
  )
}
