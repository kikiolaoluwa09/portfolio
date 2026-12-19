const INK = '#1e293b'
const BOOSTERS = [34, 110]
const BOOSTER_BANDS = [96, 138, 180, 222]
const ENGINES = [70, 80, 90]

/**
 * Space shuttle on its orange fuel tank between two white boosters, seen from behind the pad.
 * Drawn in flat shapes with one darker side each, so it stays crisp at any size.
 */
export default function ShuttleArt() {
  return (
    <svg viewBox="0 0 160 290" aria-hidden="true" className="size-full overflow-visible">
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {BOOSTERS.map((x) => (
          <g key={x}>
            <path d={`M${x} 82 L${x + 8} 58 L${x + 16} 82 Z`} fill="#e2e8f0" />
            <rect x={x} y="82" width="16" height="168" fill="#f8fafc" />
            <path d={`M${x + 11} 83 V249`} stroke="#cbd5e1" strokeWidth="5" />
            {BOOSTER_BANDS.map((y) => (
              <path key={y} d={`M${x} ${y} h16`} />
            ))}
            <rect x={x} y="82" width="16" height="7" fill="#ff7a2f" />
            <path d={`M${x + 1} 250 h14 l4 14 h-22 Z`} fill="#475569" />
          </g>
        ))}

        {/* Fuel tank */}
        <path d="M54 92 Q54 34 80 10 Q106 34 106 92 V236 Q80 248 54 236 Z" fill="#f5832b" />
        <path d="M92 26 Q102 46 102 92 V234" fill="none" stroke="#c95d12" strokeWidth="7" strokeLinecap="round" />
        <path d="M64 44 Q60 62 60 92 V150" fill="none" stroke="#ffb877" strokeWidth="3" strokeLinecap="round" />
        <path d="M73 17 Q80 8 80 4 Q80 8 87 17 Q80 21 73 17 Z" fill={INK} />
        <path d="M54 92 Q80 100 106 92" fill="none" />

        {/* Orbiter: delta wings, fuselage, cockpit, cargo doors */}
        <path d="M64 150 Q56 190 18 232 V246 H64 Z M96 150 Q104 190 142 232 V246 H96 Z" fill="#6b8b99" />
        <path d="M18 240 H62 M98 240 H142" stroke="#f8fafc" strokeWidth="4" />
        <path d="M62 138 Q62 104 80 84 Q98 104 98 138 V246 H62 Z" fill="#f8fafc" />
        <path d="M93 120 Q95 130 95 140 V244" fill="none" stroke="#cbd5e1" strokeWidth="5" />
        <path d="M70 98 Q80 88 90 98 Q86 88 80 84 Q74 88 70 98 Z" fill={INK} />
        <path d="M69 114 L78 110 V118 L70 121 Z M91 114 L82 110 V118 L90 121 Z" fill="#0f2740" strokeWidth="1" />
        <path d="M80 134 V214 M66 134 H94 M66 162 H94 M66 190 H94" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
        <rect x="64" y="198" width="10" height="6" rx="1" fill="#d0303a" strokeWidth="1" />

        {/* Tail fin, manoeuvring pods and main engines */}
        <path d="M62 222 Q58 222 58 232 V250 H72 V232 Q72 222 66 222 Z M98 222 Q102 222 102 232 V250 H88 V232 Q88 222 94 222 Z" fill="#e2e8f0" />
        <path d="M80 196 L84 248 H76 Z" fill="#334155" />
        {ENGINES.map((x) => (
          <path key={x} d={`M${x - 3} 248 h6 l3 13 h-12 Z`} fill="#64748b" />
        ))}
      </g>
    </svg>
  )
}
