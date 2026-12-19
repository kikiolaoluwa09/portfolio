import { useEffect, useState } from 'react'

const CLOCK_FORMAT = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
const CLOCK_CHECK_MS = 5000

/** The local time the way an iPhone's status bar shows it: without AM or PM. */
const currentTime = () =>
  CLOCK_FORMAT.formatToParts(new Date())
    .filter(({ type }) => type !== 'dayPeriod')
    .map(({ value }) => value)
    .join('')
    .trim()

/**
 * iPhone status bar. The time and the icons are each centred in the space beside the Dynamic
 * Island, which `PhoneFrame` draws over the middle column.
 */
export default function StatusBar() {
  const [time, setTime] = useState(currentTime)

  useEffect(() => {
    const timer = setInterval(() => setTime(currentTime()), CLOCK_CHECK_MS)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid h-15.5 grid-cols-[1fr_calc(var(--spacing)*31)_1fr] items-center pt-1">
      <span className="pl-3 text-center text-base leading-none font-semibold tabular-nums">{time}</span>
      <span />
      <span className="flex items-center justify-center gap-1.5 pr-3">
        <svg viewBox="0 0 18 12" className="h-3 fill-current">
          <rect y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="4.9" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="9.8" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="14.7" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="2" className="h-3">
          <path d="M1 4.2 A10.6 10.6 0 0 1 16 4.2" />
          <path d="M3.7 7 A6.8 6.8 0 0 1 13.3 7" />
          <path d="M8.5 11.8 L6.2 9.4 A3.2 3.2 0 0 1 10.8 9.4 Z" stroke="none" className="fill-current" />
        </svg>
        <svg viewBox="0 0 27.5 13" className="h-3.25 fill-current">
          <rect x="0.5" y="0.5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="21" height="9" rx="2.5" />
          <path d="M26 4.4 v4.2 q1.4 -0.6 1.4 -2.1 t-1.4 -2.1 Z" opacity="0.45" />
        </svg>
      </span>
    </div>
  )
}
