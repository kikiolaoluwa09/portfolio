const pivot = (x, y) => ({ transformOrigin: `${x}px ${y}px` })

/**
 * Light mode's paper-plane pilot, drawn. Stands in for the 3D one where WebGL is missing. Its arm
 * waves, its legs paddle and its scarf flutters in CSS, and all of it rests for reduced motion.
 */
export default function PilotArt() {
  return (
    <svg
      viewBox="0 0 56 60"
      width="56"
      height="60"
      aria-hidden="true"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="overflow-visible stroke-ink"
    >
      {/* Folded-paper wings */}
      <path d="M24 30 L2 18 L23 37 Z M32 30 L54 18 L33 37 Z" className="fill-white" />
      <path d="M2 18 L23 37 L16 39 Z M54 18 L33 37 L40 39 Z" className="fill-mist-strong" />

      <g className="motion-safe:animate-astro-kick" style={pivot(24, 43)}>
        <path d="M24 43 L22 51" strokeWidth="6.5" />
        <path d="M24 43 L22 51" strokeWidth="4.6" className="stroke-graphite" />
        <path d="M18.5 51 h6 v4.5 h-7.5 q0 -3 1.5 -4.5 Z" className="fill-ink" />
      </g>
      <g className="motion-safe:animate-astro-kick [animation-delay:-1.1s]" style={pivot(32, 43)}>
        <path d="M32 43 L34 51" strokeWidth="6.5" />
        <path d="M32 43 L34 51" strokeWidth="4.6" className="stroke-graphite" />
        <path d="M31.5 51 h6 q1.5 1.5 1.5 4.5 H31.5 Z" className="fill-ink" />
      </g>

      {/* Arms: one rests, one waves */}
      <path d="M21 31 L15 37 L17 42" fill="none" strokeWidth="6" />
      <path d="M21 31 L15 37 L17 42" fill="none" strokeWidth="4.2" className="stroke-mist-strong" />
      <circle cx="17.4" cy="43" r="2.6" className="fill-white" />
      <g className="motion-safe:animate-astro-wave" style={pivot(35, 31)}>
        <path d="M35 31 L42 28 L44 20" fill="none" strokeWidth="6" />
        <path d="M35 31 L42 28 L44 20" fill="none" strokeWidth="4.2" className="stroke-mist-strong" />
        <circle cx="44.4" cy="18.5" r="2.8" className="fill-white" />
      </g>

      <path d="M20 29 Q28 25 36 29 L36.5 42 Q36 45 28 45 Q20 45 19.5 42 Z" className="fill-mist-strong" />
      <path d="M28 30 V41" />
      <path d="M19.7 41 H36.3" strokeWidth="2" />

      {/* Scarf */}
      <g className="motion-safe:animate-astro-kick" style={pivot(33, 28)}>
        <path d="M33 26.5 Q40 24 45 28 T54 27 L53 32 Q48 35 44 32 T33 30.5 Z" className="fill-accent" />
      </g>

      {/* Head, cap and goggles */}
      <circle cx="28" cy="16.5" r="10" className="fill-white" />
      <path d="M17.5 16 Q16.5 5 28 4.6 Q39.5 5 38.5 16 Q38.6 21 36.6 22.4 Q35.6 14.6 33 12.6 H23 Q20.4 14.6 19.4 22.4 Q17.4 21 17.5 16 Z" className="fill-graphite" />
      <path d="M18 10.5 H38" strokeWidth="2" />
      <circle cx="24.2" cy="10" r="3.4" className="fill-accent" />
      <circle cx="31.8" cy="10" r="3.4" className="fill-accent" />
      <path d="M22.6 9 Q23.2 7.8 24.4 7.8 M30.2 9 Q30.8 7.8 32 7.8" fill="none" className="stroke-white" />
      <path d="M23 17.6 Q24.4 15.6 25.8 17.6 M30.2 17.6 Q31.6 15.6 33 17.6 M25.6 20.6 Q28 23 30.4 20.6" fill="none" strokeWidth="1.3" />
      <path d="M20.5 27 Q28 31 35.5 27" fill="none" strokeWidth="5.4" />
      <path d="M20.5 27 Q28 31 35.5 27" fill="none" strokeWidth="3.6" className="stroke-accent" />
    </svg>
  )
}
