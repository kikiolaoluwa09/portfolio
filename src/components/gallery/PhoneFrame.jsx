import { useEffect, useState } from 'react'
const CLOCK_FORMAT = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
})

function getCurrentTime() {
  return CLOCK_FORMAT.format(new Date())
}

/**
 * Physical iPhone around the photo viewer: titanium bezel, side buttons, Dynamic Island,
 * status bar and home indicator, at the real 19.5:9 screen ratio. The black Dynamic Island and
 * status symbols sit directly over the photo, with a bright edge around the island for contrast.
 * It's sized to 80% of the previous viewport fit while preserving the screen ratio.
 * `children` fill the screen below the status bar, which follows the theme like Photos.
 */
export default function PhoneFrame({ children }) {
  const [time, setTime] = useState(getCurrentTime)

  useEffect(() => {
    const updateTime = () => {
      const currentTime = getCurrentTime()
      setTime((previousTime) => (previousTime === currentTime ? previousTime : currentTime))
    }
    const timer = window.setInterval(updateTime, 15_000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="relative w-[min(19.2rem,calc((100svh-2.5rem)*0.3692),calc((100vw-2rem)*0.8))] rounded-[3.4rem] border-[3px] border-zinc-400/70 bg-zinc-950 p-[0.6rem] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/20 dark:border-zinc-600/80">
      {/* Side hardware: action button and volume on the left, side button on the right. */}
      <span aria-hidden="true" className="absolute top-24 -left-1 h-7 w-0.5 rounded-l bg-zinc-500" />
      <span aria-hidden="true" className="absolute top-36 -left-1 h-12 w-0.5 rounded-l bg-zinc-500" />
      <span aria-hidden="true" className="absolute top-52 -left-1 h-12 w-0.5 rounded-l bg-zinc-500" />
      <span aria-hidden="true" className="absolute top-40 -right-1 h-20 w-0.5 rounded-r bg-zinc-500" />

      <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[2.85rem] bg-white text-gray-900 dark:bg-black dark:text-white">
        <div
          aria-hidden="true"
          className="relative z-20 grid h-12 shrink-0 grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-1 px-3 pt-1 text-[11px] font-semibold tabular-nums text-gray-900 max-[279px]:text-[10px] max-[359px]:gap-px max-[359px]:px-1 sm:px-6 sm:text-[13px] dark:text-white"
        >
          <span className="whitespace-nowrap">{time}</span>
          <div className="pointer-events-none relative z-30 mx-auto flex h-7 w-[clamp(2.5rem,20vw,6.5rem)] items-center justify-end rounded-full bg-black px-3 shadow-[0_1px_5px_rgba(0,0,0,0.65)] ring-1 ring-white/45">
            <span className="h-2 w-2 rounded-full bg-zinc-800 ring-1 ring-sky-900/60" />
          </div>
          <span className="flex items-center justify-self-end gap-1 max-[279px]:gap-0 max-[359px]:gap-px">
            <svg aria-hidden="true" viewBox="0 0 16 12" className="h-3 w-4 fill-current max-[279px]:h-2 max-[279px]:w-2.5 max-[359px]:h-2.5 max-[359px]:w-3">
              <path d="M1 9h2v2H1zm3.25-2h2v4h-2zm3.25-2h2v6h-2zm3.25-2h2v8h-2z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 16 12" className="h-3 w-4 fill-current max-[279px]:h-2 max-[279px]:w-2.5 max-[359px]:h-2.5 max-[359px]:w-3">
              <path d="M1.2 3.7a10.5 10.5 0 0 1 13.6 0l-1.3 1.5a8.5 8.5 0 0 0-11 0L1.2 3.7Zm2.7 3.1a6.4 6.4 0 0 1 8.2 0l-1.35 1.5a4.4 4.4 0 0 0-5.5 0L3.9 6.8Zm3.2 3.2a1.8 1.8 0 0 1 2 0L8 12l-.9-2Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 26 13" className="h-[13px] w-[26px] fill-current max-[279px]:h-[9px] max-[279px]:w-[18px] max-[359px]:h-[11px] max-[359px]:w-[22px]">
              <rect
                x="0.75"
                y="1"
                width="21"
                height="11"
                rx="3.25"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect x="3" y="3.25" width="16.5" height="6.5" rx="1.5" />
              <path d="M23 4.25a2 2 0 0 1 0 4.5z" />
            </svg>
          </span>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>

        {/* Home indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 z-30 h-1.5 w-24 -translate-x-1/2 rounded-full bg-gray-900/85 dark:bg-white/85 sm:w-32"
        />
      </div>
    </div>
  )
}
