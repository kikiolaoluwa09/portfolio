import { cn } from '../../lib/cn'
import { ASTRONAUT } from './cursorSpecs'

// White, ice blue and near-black, matching the 3D model.
const SUIT = '#ffffff'
const SHADE = '#a5d8f3'
const INK = '#0d1b2a'
const VISOR_STAR =
  'M33 11.6 L33.8 14.9 L36.2 13.8 L35.1 16.2 L38.4 17 L35.1 17.8 L36.2 20.2 L33.8 19.1 L33 22.4 L32.2 19.1 L29.8 20.2 L30.9 17.8 L27.6 17 L30.9 16.2 L29.8 13.8 L32.2 14.9 Z'

// Poses ease with an overshoot, so limbs land like they have weight. Pivots are in viewBox units.
const limbClass = 'transition-transform duration-300 ease-jelly motion-reduce:transition-none'
const pivot = (x, y) => ({ transformOrigin: `${x}px ${y}px` })

/** A suit limb: ink outline, white fabric, and an ink seam across it. */
function Limb({ d, band, width = 7 }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={width + 2} />
      <path d={d} stroke={SUIT} strokeWidth={width} />
      <path d={band} stroke={INK} strokeWidth="1.3" strokeLinecap="butt" />
    </g>
  )
}

function Boot({ x, y }) {
  return (
    <path
      d={`M${x - 3.6} ${y - 2} h7 v3 q0 3 -3 3 h-3.4 q-2.6 0 -2.6 -2.6 z`}
      fill={SHADE}
      stroke={INK}
      strokeWidth="1"
    />
  )
}

/**
 * Spacewalking astronaut. One glove reaches up-left, its fingertip on the hotspot, and never
 * moves; the rest is alive: the legs paddle, the visor star twinkles, the pack's thruster
 * flickers. Over something clickable the visor lights up with a smile and the free arm waves;
 * a press turns the wave into a thumbs-up and opens the thruster.
 *
 * Loops are CSS (compositor only) and stop for reduced motion.
 *
 * @param {{ isHovering: boolean, isPressed: boolean }} props
 */
export default function AstronautArt({ isHovering, isPressed }) {
  const isSmiling = isHovering || isPressed
  const isWaving = isHovering && !isPressed

  return (
    <svg
      viewBox={`0 0 ${ASTRONAUT.size} ${ASTRONAUT.size}`}
      width={ASTRONAUT.size}
      height={ASTRONAUT.size}
      aria-hidden="true"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="astronaut-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#050b14" />
          <stop offset="0.72" stopColor="#0d1b2a" />
          <stop offset="1" stopColor="#a5d8f3" />
        </linearGradient>
      </defs>

      {/* Thruster flame, under the pack */}
      <g className={limbClass} style={{ ...pivot(47, 42), scale: isPressed ? '1.5 2' : isHovering ? '1.15 1.3' : '1' }}>
        <path
          d="M44.4 41.5 Q47 43 49.6 41.5 L48.2 47 Q47 49 45.8 47 Z"
          fill="#7fd0f7"
          className="motion-safe:animate-flame"
          style={pivot(47, 41.5)}
        />
      </g>

      {/* Life-support pack: big, squared, rising behind the helmet */}
      <path d="M29 9 L42 7 Q50 8 50.5 15 L51 38 Q50 41 46 41 L34 41 Z" fill={SHADE} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M46 14 L46.5 36" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <rect x="44" y="39" width="6" height="3" rx="1" fill={INK} stroke={INK} strokeWidth="0.8" />

      {/* Legs, drifting out of step */}
      <g className="motion-safe:animate-astro-kick" style={pivot(38, 41)}>
        <Limb d="M38 41 L42.5 47 L41.5 53" band="M38.6 46.6 L45 43.6" />
        <Boot x={41.5} y={54.5} />
      </g>
      <g className="motion-safe:animate-astro-kick [animation-delay:-1.1s]" style={pivot(29, 41)}>
        <Limb d="M29 41 L30.5 48 L27 53.5" band="M26.4 47 L33.8 45.4" />
        <Boot x={26.5} y={55} />
      </g>

      {/* Reaching arm: still, so the fingertip stays on the hotspot */}
      <Limb d="M26 31 L18 24 L12.5 13.5" band="M12.6 20.6 L18.6 16.6" width={6.4} />
      <path d="M4.6 4.2 Q6.2 3.4 7.4 5 L10 8.6 Q14.2 8 15 11 Q15.4 14.4 12 15.4 Q8.6 16 7.8 12.8 L4.2 6.4 Q3.6 4.8 4.6 4.2 Z" fill={SUIT} stroke={INK} strokeWidth="1" strokeLinejoin="round" />

      {/* Torso and chest pack */}
      <path d="M24 28 Q33 24 42 28 L43 40 Q42 44 37 44 L29 44 Q24.5 44 24 40 Z" fill={SUIT} stroke={INK} strokeWidth="1.2" />
      <path d="M40 28 L41 40 Q40.5 42.5 38 43" fill="none" stroke={SHADE} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="27" y="31" width="12" height="8" rx="1.6" fill="#d6edf9" stroke={INK} strokeWidth="0.9" />
      <path d="M29 33.4 H32.6 M29 35.2 H32.6 M29 37 H31.4" stroke={INK} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="36" cy="33.8" r="1.4" fill={INK} />
      <rect x="34.4" y="36.2" width="3.2" height="1.2" rx="0.6" fill="#4fb3e8" className="motion-safe:animate-twinkle" style={pivot(36, 36.8)} />

      {/* Free arm: hangs by its side, waves on hover, thumbs-up on press */}
      <g className={limbClass} style={{ ...pivot(41.5, 31), rotate: isPressed ? '-95deg' : isWaving ? '-135deg' : '0deg' }}>
        <g className={cn(isWaving && 'motion-safe:animate-astro-wave')} style={pivot(41.5, 31)}>
          <Limb d="M41.5 31 L47.5 36 L46.5 42" band="M42.6 37 L47.8 31.8" width={6.2} />
          <path
            d="M47.6 44 L52.6 42.6"
            stroke={SHADE}
            strokeWidth="2.6"
            strokeLinecap="round"
            className={limbClass}
            style={{ ...pivot(47, 44.4), scale: isPressed ? '1' : '0' }}
          />
          <circle cx="46.2" cy="44.4" r="3.3" fill={SUIT} stroke={INK} strokeWidth="1" />
        </g>
      </g>

      {/* Helmet, nodding toward whatever it is about to press */}
      <g className={limbClass} style={{ ...pivot(32, 26), rotate: isPressed ? '-10deg' : isHovering ? '-5deg' : '0deg' }}>
        <circle cx="31.5" cy="17" r="11" fill={SUIT} stroke={INK} strokeWidth="1.2" />
        <path d="M40.5 13 Q42 21 35.5 26" fill="none" stroke={SHADE} strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="30" cy="17.4" rx="8.3" ry="7.6" fill="url(#astronaut-visor)" stroke={INK} strokeWidth="1.1" />
        <path d="M24.2 15 Q25.4 11.8 28.6 11.4" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
        <g className={cn('transition-opacity duration-200 motion-reduce:transition-none', isSmiling && 'opacity-0')}>
          <path d={VISOR_STAR} fill="#ffffff" className="motion-safe:animate-twinkle" style={pivot(33, 17)} />
        </g>
        <g
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="1.5"
          strokeLinecap="round"
          className={cn('transition-opacity duration-200 motion-reduce:transition-none', !isSmiling && 'opacity-0')}
        >
          <path d="M25.2 17 Q26.6 14.8 28 17 M31.6 17 Q33 14.8 34.4 17" />
          <path d="M27.6 20 Q29.8 22.2 32 20" />
        </g>
      </g>
    </svg>
  )
}
