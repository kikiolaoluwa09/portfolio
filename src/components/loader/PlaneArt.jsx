import { motion } from 'framer-motion'

const BODY = 'M16 58 Q20 45 46 44 H244 Q288 46 306 64 Q302 79 262 81 H96 Q44 79 16 58 Z'
const TAIL_FIN = 'M34 46 L14 6 H38 L76 44 Z'
const WING = 'M184 70 L104 100 H126 L218 74 Z'
const STABILISER = 'M36 58 L4 50 H24 L68 60 Z'
const ENGINE = 'M162 86 H190 Q197 92 190 98 H162 Q156 92 162 86 Z'
const PENCIL_LINES = [BODY, TAIL_FIN, WING, STABILISER, ENGINE]

const WHEELS = [
  { x: 136, top: 84 },
  { x: 152, top: 84 },
  { x: 254, top: 80 },
]

// Receives the LoadingScreen's "visible" / "exit" variant labels by propagation. The wheels fold
// up into the body once the plane has left the ground.
const gearVariants = {
  visible: { scaleY: 1 },
  exit: { scaleY: 0, transition: { delay: 0.6, duration: 0.25, ease: 'easeIn' } },
}

/** Airliner drawn in pencil on paper, facing right. The wheels touch the bottom edge. */
export default function PlaneArt() {
  return (
    <svg
      viewBox="0 0 320 118"
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-full overflow-visible stroke-graphite"
    >
      <motion.g variants={gearVariants} style={{ originY: 0 }}>
        {WHEELS.map(({ x, top }) => (
          <g key={x}>
            <path d={`M${x} ${top} V108`} strokeWidth="3" />
            <circle cx={x} cy="111" r="6" className="fill-ink" />
            <circle cx={x} cy="111" r="2" stroke="none" className="fill-paper" />
          </g>
        ))}
      </motion.g>

      <path d={TAIL_FIN} className="fill-accent/85" />
      <path d="M26 14 H42 M30 24 H50" strokeWidth="3" className="stroke-white/80" />
      <path d={BODY} className="fill-white" />
      {/* Belly in shade, hatched like the rest of the sketches */}
      <path d="M60 73 Q160 78 296 70 Q288 79 262 81 H96 Q74 80 60 73 Z" stroke="none" className="fill-mist-strong" />
      <path d="M78 76 L84 80 M96 76 L101 80 M232 77 L237 80 M248 76 L254 80 M264 75 L270 79" strokeWidth="1" opacity="0.5" />
      <path d="M30 63 Q60 68 104 68 H302" strokeWidth="3" className="stroke-accent" />
      <path d="M92 56 H236" strokeWidth="6" strokeDasharray="0.1 11" className="stroke-ink-muted" />
      <path d="M76 50 H84 V68 H76 Z M246 50 H254 V68 H246 Z" strokeWidth="1.4" className="fill-white" />
      <path d="M268 52 L284 55 L290 61 H268 Z M276 53.5 V61" strokeWidth="1.4" className="fill-mist-strong" />
      <path d={STABILISER} className="fill-mist" />
      <path d={ENGINE} className="fill-white" />
      <path d="M186 86 Q192 92 186 98" strokeWidth="3" className="stroke-accent" />
      <path d={WING} className="fill-mist" />

      {/* The pencil going over its own lines */}
      <g strokeWidth="1" opacity="0.35" transform="translate(1.6 -1.4) rotate(0.4)">
        {PENCIL_LINES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}
