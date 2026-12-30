import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { playCue } from '../../lib/sound'
import Button from './Button'
import WaterRing from './WaterRing'

const RESET_AFTER_MS = 1800
// The icon swaps like a drop turning over: out fast, in on a bouncy spring.
const ICON_IN = { type: 'spring', stiffness: 380, damping: 25 }
const ICON_OUT = { duration: 0.1 }
const HIDDEN = { opacity: 0, scale: 0.4, rotate: -45 }
const SHOWN = { opacity: 1, scale: 1, rotate: 0 }

const icons = { idle: Copy, copied: Check, failed: X }
const announcements = { idle: '', copied: 'Copied to clipboard', failed: 'Copy failed' }

/**
 * Small icon button that copies `value` to the clipboard. The icon morphs to a check (or a
 * cross when the clipboard is unavailable or refuses), success sends out a water ring, the result is announced to screen
 * readers, and it resets after a moment.
 *
 * @param {{ value: string, label: string }} props `label` names what is copied, e.g. the email.
 */
export default function CopyButton({ value, label }) {
  const shouldReduceMotion = useReducedMotion()
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(undefined)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const showStatus = (next) => {
    playCue(next === 'copied' ? 'success' : 'error')
    setStatus(next)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setStatus('idle'), RESET_AFTER_MS)
  }

  const handleCopy = async () => {
    if (!navigator.clipboard) {
      showStatus('failed')
      return
    }
    try {
      await navigator.clipboard.writeText(value)
      showStatus('copied')
    } catch (error) {
      console.warn('Copy to clipboard failed:', error)
      showStatus('failed')
    }
  }

  const Icon = icons[status]

  return (
    <>
      <Button
        variant="icon"
        size="icon"
        onClick={handleCopy}
        aria-label={`Copy ${label}`}
        className="h-8 w-8 shrink-0 pointer-coarse:size-11 text-ink-muted hover:bg-gray-900/6 hover:text-ink dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
      >
        {status === 'copied' && <WaterRing />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            className="inline-flex"
            initial={shouldReduceMotion ? false : HIDDEN}
            animate={SHOWN}
            exit={shouldReduceMotion ? undefined : { ...HIDDEN, transition: ICON_OUT }}
            transition={shouldReduceMotion ? { duration: 0 } : ICON_IN}
          >
            <Icon
              aria-hidden="true"
              size={14}
              className={status === 'copied' ? 'text-emerald-600 dark:text-emerald-400' : undefined}
            />
          </motion.span>
        </AnimatePresence>
      </Button>
      <span role="status" className="sr-only">
        {announcements[status]}
      </span>
    </>
  )
}
