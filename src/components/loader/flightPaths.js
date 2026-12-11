// Small, eased offsets keep the vehicle gliding forward instead of performing
// abrupt loops around the progress bar.
const TAU = Math.PI * 2

const envelope = (t) => Math.sin(Math.PI * t) ** 2

export const FLIGHT_PATHS = [
  {
    name: 'lift',
    duration: 2.8,
    forward: 76,
    path: (t) => {
      const arc = envelope(t)
      return { x: 10 * arc, y: -8 * arc, z: 1 }
    },
  },
  {
    name: 'breeze',
    duration: 3.2,
    forward: 76,
    path: (t) => {
      const sway = Math.sin(TAU * t) * envelope(t)
      return { x: 5 * sway, y: -6 * sway, z: 1 }
    },
  },
  {
    name: 'settle',
    duration: 2.6,
    forward: 76,
    path: (t) => {
      const arc = envelope(t)
      const bob = Math.sin(TAU * t) * arc
      return { x: 12 * arc, y: 4 * bob, z: 1 }
    },
  },
]

const HEADING_STEP = 0.001
const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Pose at time t (0..1), including a heading that follows the shallow glide. */
export function evaluateFlightPath(flightPath, t) {
  const eased = easeInOutSine(Math.min(Math.max(t, 0), 1))
  const here = flightPath.path(eased)
  const ahead = flightPath.path(Math.min(eased + HEADING_STEP, 1))
  const dx = (ahead.x - here.x) / HEADING_STEP + flightPath.forward
  const dy = (ahead.y - here.y) / HEADING_STEP
  const heading = dx === 0 && dy === 0 ? 0 : (Math.atan2(dy, dx) * 180) / Math.PI
  return { ...here, heading }
}

export const CRUISE_POSE = { x: 0, y: 0, z: 1, heading: 0 }
