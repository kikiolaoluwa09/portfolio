const STAR_COUNT = 70
const TWINKLE_EVERY = 9

// Scattered by fixed steps that never line up, so the sky is the same on every render.
const STARS = Array.from({ length: STAR_COUNT }, (_, index) => ({
  x: (index * 61.8) % 100,
  y: (index * 37.7 + (index % 7) * 5) % 100,
  size: 1 + ((index * 13) % 5) * 0.4,
  isTwinkling: index % TWINKLE_EVERY === 0,
}))

/** Dark mode's loading sky: still stars, a few of them twinkling, and the Earth far below. */
export default function NightSky() {
  return (
    <div className="absolute inset-0 hidden overflow-hidden dark:block">
      {STARS.map(({ x, y, size, isTwinkling }) => (
        <span
          key={`${x}-${y}`}
          style={{ left: `${x}%`, top: `${y}%`, width: size * (isTwinkling ? 2 : 1), height: size * (isTwinkling ? 2 : 1) }}
          className={`absolute rounded-full bg-white ${isTwinkling ? 'motion-safe:animate-twinkle' : 'opacity-50'}`}
        />
      ))}
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="absolute top-[38%] left-[-14%] w-48 -rotate-12 opacity-90 drop-shadow-[0_0_28px_rgb(96_165_250/0.45)] sm:left-[4%] sm:w-64"
      >
        <defs>
          <clipPath id="loader-earth">
            <circle cx="60" cy="60" r="56" />
          </clipPath>
        </defs>
        <g clipPath="url(#loader-earth)">
          <rect width="120" height="120" fill="#2f7fd1" />
          <path d="M20 30 Q36 16 52 24 Q60 34 48 42 Q50 54 36 56 Q20 50 14 40 Z M62 62 Q80 54 92 66 Q98 82 82 98 Q66 96 66 82 Q56 74 62 62 Z M78 14 Q96 18 104 34 Q94 40 84 32 Z" fill="#4fa97a" />
          <path d="M6 64 Q26 58 44 66 M40 100 Q58 92 74 106 M66 44 Q86 38 110 48" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" />
          <circle cx="84" cy="78" r="64" fill="none" stroke="#0b1220" strokeOpacity="0.45" strokeWidth="34" />
        </g>
      </svg>
    </div>
  )
}
