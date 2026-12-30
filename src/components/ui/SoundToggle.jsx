import { Volume2, VolumeX } from 'lucide-react'
import { cn } from '../../lib/cn'
import { toggleSound, useIsSoundOn } from '../../lib/sound'
import Button from './Button'

/** Switches the site's sounds on and off. Browsers keep it off until the first press. */
export default function SoundToggle({ className }) {
  const isOn = useIsSoundOn()
  const Icon = isOn ? Volume2 : VolumeX

  return (
    // The attribute is `SOUND_TOGGLE_ATTRIBUTE` in lib/sound.js.
    <Button
      data-sound-toggle
      variant="icon"
      size="icon"
      onClick={toggleSound}
      aria-label="Sound"
      aria-pressed={isOn}
      className={cn(
        'h-10 w-10 shrink-0 text-ink hover:bg-mist-strong sm:h-11 sm:w-11 pointer-coarse:size-11 dark:text-white dark:hover:bg-white/10',
        className,
      )}
      icon={<Icon aria-hidden="true" size={18} />}
    />
  )
}
