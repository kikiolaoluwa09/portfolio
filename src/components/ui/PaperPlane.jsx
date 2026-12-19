import { cn } from '../../lib/cn'

/**
 * Paper plane crossing the screen, trailing a dashed pencil line: folded wings, a shaded keel and
 * orange tips. `className` sets its height on the screen, width and speed.
 *
 * @param {{ className: string }} props
 */
export default function PaperPlane({ className }) {
  return (
    <div className={cn('absolute left-0 motion-safe:animate-plane-cross motion-reduce:translate-x-[12vw]', className)}>
      <svg viewBox="0 0 220 70" aria-hidden="true" className="w-full overflow-visible">
        <path
          d="M4 52 Q40 66 66 44 T130 40"
          fill="none"
          strokeWidth="2"
          strokeDasharray="7 7"
          strokeLinecap="round"
          className="stroke-graphite/60 dark:stroke-slate-400/60"
        />
        <g stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M216 14 L132 22 L158 36 Z" fill="#ffffff" />
          <path d="M216 14 L158 36 L154 58 Z" fill="#b9cbe0" />
          <path d="M216 14 L154 58 L172 42 Z" fill="#8ea6c2" />
          <path d="M216 14 L172 42 L192 56 Z" fill="#e8f0f9" />
          <path d="M132 22 L148 20.5 L164 33.5 L158 36 Z M192 56 L195.5 49 L181 36 L172 42 Z" fill="#ff7a2f" />
        </g>
      </svg>
    </div>
  )
}
