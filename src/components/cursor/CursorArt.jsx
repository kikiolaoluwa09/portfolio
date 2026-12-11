// Cursor artwork. Each art's `hotspot` is the exact click point (top-left, like
// a normal arrow) and `emitter` is where its trail comes out, both in px within
// a `size`×`size` box.

export const ASTRONAUT = { size: 40, hotspot: [4, 4], emitter: [28, 33] }
export const PAPER_PLANE = { size: 32, hotspot: [2, 2], emitter: [17, 20] }

/** Mini astronaut reaching up-left (the glove is the hotspot), jetpack on the back. */
export function AstronautArt() {
  return (
    <svg
      viewBox="0 0 40 40"
      width={ASTRONAUT.size}
      height={ASTRONAUT.size}
      aria-hidden="true"
      className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
    >
      <defs>
        <linearGradient id="cursor-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="0.6" stopColor="#3730a3" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Jetpack */}
      <rect x="23" y="18" width="9" height="13" rx="3" fill="#94a3b8" />
      <rect x="25" y="30" width="5" height="2.5" rx="1" fill="#64748b" />

      {/* Legs */}
      <rect x="15" y="29" width="5" height="7" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <rect x="21" y="29" width="5" height="7" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* Arms: raised (to the hotspot) and resting */}
      <path d="M16 21 L7 8" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 21 L30 27" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="5.5" cy="5.5" r="2.8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* Body + chest panel */}
      <rect x="14" y="18" width="13" height="14" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <rect x="17.5" y="22" width="6" height="4" rx="1" fill="#38bdf8" />
      <circle cx="19" cy="24" r="0.7" fill="#f8fafc" />
      <circle cx="22" cy="24" r="0.7" fill="#fbbf24" />

      {/* Helmet + visor with a highlight */}
      <circle cx="20.5" cy="12.5" r="7.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <ellipse cx="21.5" cy="12.8" rx="5" ry="4" fill="url(#cursor-visor)" />
      <ellipse cx="19.6" cy="11.4" rx="1.6" ry="1" fill="#ffffff" opacity="0.8" />
    </svg>
  )
}

/** Folded paper plane with its nose (the hotspot) pointing up-left. */
export function PaperPlaneArt() {
  return (
    <svg
      viewBox="0 0 32 32"
      width={PAPER_PLANE.size}
      height={PAPER_PLANE.size}
      aria-hidden="true"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="drop-shadow-[0_3px_4px_rgba(17,24,39,0.18)]"
    >
      <path d="M2 2 L29 12 L14 14 Z" fill="#ffffff" stroke="#1f2937" />
      <path d="M2 2 L14 14 L12 29 Z" fill="#f3f4f6" stroke="#1f2937" />
      <path d="M14 14 L18.5 18.5" fill="none" stroke="#1f2937" />
    </svg>
  )
}
