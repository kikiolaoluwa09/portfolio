/**
 * Decorative phone bezel. Width is capped by viewport height so the frame
 * (plus the controls under it) always fits on short screens.
 */
export default function PhoneFrame({ children }) {
  return (
    <div className="relative w-[min(19rem,calc((100svh-9rem)*0.5))] rounded-[2.6rem] border-[3px] border-zinc-600/80 bg-zinc-950 p-2.5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/15 dark:border-zinc-700">
      {/* Side hardware buttons */}
      <span aria-hidden="true" className="absolute top-20 -left-1 h-7 w-0.5 rounded-l bg-zinc-600" />
      <span aria-hidden="true" className="absolute top-30 -left-1 h-10 w-0.5 rounded-l bg-zinc-600" />
      <span aria-hidden="true" className="absolute top-24 -right-1 h-12 w-0.5 rounded-r bg-zinc-600" />

      <div className="relative aspect-9/16 overflow-hidden rounded-[2rem] bg-black">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-20 flex h-4 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 ring-1 ring-sky-900/60" />
        </div>

        {children}

        {/* Home indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1 w-20 -translate-x-1/2 rounded-full bg-white/75"
        />
      </div>
    </div>
  )
}
