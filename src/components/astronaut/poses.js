// Poses and tricks for the 3D characters (astronaut and pilot): pure data and maths. Angles are in radians. An arm hangs
// straight down at 0; on the viewer's left a negative `Z` swings it outward and up, on the right a
// positive one does. A negative `elbowX` bends a forearm toward the viewer.

const degrees = (value) => (value * Math.PI) / 180
const { sin, PI } = Math

/** Every joint value the stage springs toward. 0 to 1: point, thumb, smile, thrust. */
export const FLOAT_POSE = {
  lift: 0,
  bodyX: 0,
  bodyY: degrees(-14),
  bodyZ: degrees(4),
  headX: 0,
  headY: 0,
  headZ: 0,
  armLZ: degrees(-28),
  armLX: degrees(-12),
  elbowLZ: degrees(-12),
  elbowLX: degrees(-35),
  armRZ: degrees(28),
  armRX: degrees(-12),
  elbowRZ: degrees(12),
  elbowRX: degrees(-35),
  hipLX: degrees(-16),
  kneeLX: degrees(30),
  hipRX: degrees(6),
  kneeRX: degrees(20),
  pointL: 0,
  pointR: 0,
  thumbL: 0,
  thumbR: 0,
  smile: 0,
  thrust: 0.35,
}

const POINTING = {
  ...FLOAT_POSE,
  bodyX: degrees(-4),
  bodyY: degrees(-20),
  bodyZ: degrees(-20),
  headZ: degrees(8),
  armLZ: degrees(-124),
  armLX: 0,
  elbowLZ: 0,
  elbowLX: 0,
  pointL: 1,
  hipLX: degrees(-30),
  kneeLX: degrees(45),
}

const THUMB_UP_R = { armRZ: degrees(34), armRX: degrees(-38), elbowRZ: degrees(14), elbowRX: degrees(-62), thumbR: 1 }

/** The mouse cursor: the left fingertip is the click point in all of them. */
export const CURSOR_POSES = {
  idle: POINTING,
  hover: { ...POINTING, smile: 1, thrust: 0.6, armRZ: degrees(70), armRX: 0, elbowRZ: degrees(78), elbowRX: 0 },
  press: { ...POINTING, ...THUMB_UP_R, smile: 1, thrust: 1.5, headX: degrees(10) },
  // Both hands on it, legs trailing: something is being dragged.
  grab: {
    ...POINTING,
    pointL: 0,
    armRZ: degrees(148),
    armRX: degrees(-24),
    elbowRZ: degrees(26),
    elbowRX: degrees(-10),
    hipLX: degrees(12),
    hipRX: degrees(26),
    kneeLX: degrees(38),
    kneeRX: degrees(46),
    smile: 1,
    thrust: 1.1,
  },
}

/** What the cursor does while the mouse rests. None of them moves the pointing arm. */
export const CURSOR_IDLE_TRICKS = ['wave', 'lookAround', 'thumbsUp']

/**
 * Reaches toward something `dx`, `dy` px away (y up), with whichever arm is on that side.
 * `closeness` runs from 0 (only just noticed) to 1 (arm's length).
 */
export function reachPose(dx, dy, closeness) {
  const arm = Math.atan2(dx, -dy)
  const amount = Math.min(1, closeness * 1.6)
  const pose = { ...FLOAT_POSE, smile: 1, thrust: 0.35 + closeness * 0.6, bodyZ: degrees(dx < 0 ? 10 : -10) * closeness }
  const side = dx < 0 ? 'L' : 'R'
  // Tips a raised arm forward, so it passes in front of the helmet.
  const forward = Math.max(0, dy / (Math.hypot(dx, dy) || 1)) * 0.45
  return {
    ...pose,
    [`arm${side}Z`]: pose[`arm${side}Z`] * (1 - amount) + (arm - pose.bodyZ) * amount,
    [`arm${side}X`]: pose[`arm${side}X`] * (1 - amount) + forward * amount,
    [`elbow${side}Z`]: 0,
    [`elbow${side}X`]: pose[`elbow${side}X`] * (1 - amount),
    [`point${side}`]: amount,
  }
}

const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/**
 * Short performances over the resting pose. `at(t, seconds)` gets progress 0 to 1 and time, and
 * returns the joints it changes, plus `spinX` / `spinY` / `spinZ`: whole turns that skip the springs.
 */
export const TRICKS = {
  wave: {
    seconds: 2.4,
    at: (_, time) => ({ smile: 1, headZ: degrees(-10), armRZ: degrees(75), armRX: 0, elbowRX: 0, elbowRZ: degrees(75) + sin(time * 13) * 0.45 }),
  },
  thumbsUp: { seconds: 1.8, at: () => ({ ...THUMB_UP_R, smile: 1, headX: degrees(8) }) },
  somersault: {
    seconds: 1.7,
    at: (t) => ({ spinX: easeInOut(t) * 2 * PI, lift: sin(t * PI) * 0.3, thrust: 1.4, hipLX: degrees(-85), hipRX: degrees(-85), kneeLX: degrees(95), kneeRX: degrees(95) }),
  },
  spin: {
    seconds: 1.8,
    at: (t) => ({ spinY: easeInOut(t) * 4 * PI, armLZ: degrees(-82), armRZ: degrees(82), elbowLX: 0, elbowRX: 0, smile: 1, thrust: 0.9 }),
  },
  cartwheel: {
    seconds: 1.8,
    at: (t) => ({ spinZ: easeInOut(t) * 2 * PI, armLZ: degrees(-130), armRZ: degrees(130), elbowLX: 0, elbowRX: 0, hipLX: 0, hipRX: 0, kneeLX: 0, kneeRX: 0 }),
  },
  dance: {
    seconds: 3.2,
    at: (_, time) => {
      const beat = sin(time * 8)
      return {
        smile: 1,
        bodyZ: beat * 0.2,
        headZ: -beat * 0.25,
        lift: Math.abs(beat) * 0.16,
        armLZ: degrees(-75) + beat * 0.5,
        armRZ: degrees(75) + beat * 0.5,
        elbowLZ: degrees(-60),
        elbowRZ: degrees(60),
        elbowLX: 0,
        elbowRX: 0,
        hipLX: -0.3 - beat * 0.35,
        hipRX: -0.3 + beat * 0.35,
        kneeLX: 0.6,
        kneeRX: 0.6,
      }
    },
  },
  jetHop: {
    seconds: 2,
    // Crouch, then shoot up on the thrusters and float back down.
    at: (t) =>
      t < 0.22
        ? { lift: -0.2, hipLX: degrees(-65), hipRX: degrees(-65), kneeLX: degrees(100), kneeRX: degrees(100) }
        : { lift: sin(((t - 0.22) / 0.78) * PI) * 0.5, thrust: 2 * (1 - t) + 0.4, smile: 1, armLZ: degrees(-20), armRZ: degrees(165), elbowRX: 0, elbowRZ: 0 },
  },
  lookAround: {
    seconds: 3,
    at: (t) => ({ headY: sin(t * 2 * PI) * 0.9, bodyY: degrees(-14) + sin(t * 2 * PI) * 0.25, armRZ: degrees(62), armRX: degrees(-30), elbowRZ: degrees(-128), elbowRX: degrees(-20) }),
  },
  highFive: {
    seconds: 1.1,
    at: (t) => ({ smile: 1, lift: sin(t * PI) * 0.3, thrust: 1.2 }),
  },
}

/** What it does on its own when nothing is nearby. */
export const IDLE_TRICKS = ['wave', 'somersault', 'spin', 'cartwheel', 'dance', 'jetHop', 'lookAround', 'thumbsUp']
