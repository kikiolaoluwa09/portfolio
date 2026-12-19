import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { cn } from '../../lib/cn'
import PlaneArt from './PlaneArt'

const LIGHT_COUNT = 12
const LIGHTS = Array.from({ length: LIGHT_COUNT }, (_, index) => (index + 1) / LIGHT_COUNT)
const UNLIT_OPACITY = 0.2
const DUST = ['left-[34%] w-[9%]', 'left-[24%] w-[12%]', 'left-[12%] w-[8%]']

// Receive the LoadingScreen's "visible" / "exit" variant labels by propagation.
// Rolls along the runway, lifts its nose, then climbs away ahead of the curtain.
const TAKE_OFF_TIMES = [0, 0.42, 1]
const takeOffVariants = {
  visible: { x: '0vw', y: '0vh', rotate: 0 },
  exit: {
    x: ['0vw', '22vw', '125vw'],
    y: ['0vh', '0vh', '-75vh'],
    rotate: [0, -7, -20],
    transition: { duration: 1.05, times: TAKE_OFF_TIMES, ease: ['easeIn', 'easeIn'] },
  },
}
const speedLineVariants = {
  visible: { scaleX: 1 },
  exit: { scaleX: 2.4, transition: { duration: 0.35 } },
}
const dustVariants = {
  visible: { scale: 0, opacity: 0 },
  exit: (index) => ({
    scale: [0, 1, 1.7],
    opacity: [0, 0.6, 0],
    transition: { delay: index * 0.08, duration: 0.6 },
  }),
}

/** One runway edge light; it comes on as progress passes `at`. */
function RunwayLight({ progress, at }) {
  const opacity = useTransform(progress, [at - 0.05, at], [UNLIT_OPACITY, 1])
  return <motion.span style={{ opacity }} className="size-1.5 rounded-full bg-accent sm:size-2" />
}

/** Control tower and windsock in the same loose pencil as `PaperDesk`. */
function AirfieldSketch() {
  return (
    <>
      <svg
        viewBox="0 0 80 150"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        className="absolute bottom-0 left-[4%] w-[min(14vw,12svh,6rem)] stroke-graphite/50"
      >
        <path d="M28 150 L32 56 H48 L52 150 M14 28 H66 L58 56 H22 Z M20 28 L26 16 H54 L60 28 M40 16 V2 M30 28 L33 56 M50 28 L47 56" />
        <path d="M34 80 H47 M33 100 H48 M32 120 H49 M72 150 H6" strokeWidth="1.4" />
      </svg>
      <svg
        viewBox="0 0 80 90"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        className="absolute right-[7%] bottom-0 w-[min(14vw,12svh,5rem)] overflow-visible stroke-graphite/50"
      >
        <path d="M14 90 V6" />
        <g className="motion-safe:animate-astro-kick" style={{ transformOrigin: '14px 18px' }}>
          <path d="M14 8 L62 16 V24 L14 30 Z" className="fill-paper" />
          <path d="M28 10.5 V28 M44 13 V26" className="stroke-accent/60" strokeWidth="5" />
        </g>
      </svg>
    </>
  )
}

/**
 * Light mode's launch, in paper and pencil. The plane taxis in and the runway lights come on with
 * progress; when everything is ready the engines shake it, and pressing Continue takes off.
 *
 * @param {{ progress: import('framer-motion').MotionValue<number>, isComplete: boolean }} props
 */
export default function RunwayScene({ progress, isComplete }) {
  const shouldReduceMotion = useReducedMotion()
  const taxi = useTransform(progress, [0, 1], ['-75vw', '0vw'])
  const thrust = useTransform(progress, [0.65, 1], [0, 1])

  return (
    // The ground sits just above the loading words, whose size this repeats (see LoadingWords).
    <div className="absolute inset-x-0 bottom-[calc(min(21.9vw,38svh,19rem)+7rem)] sm:bottom-[calc(min(21.9vw,38svh,19rem)+9rem)] xl:bottom-[calc(min(21.9vw,38svh,19rem)+4.5rem)] dark:hidden">
      <AirfieldSketch />

      <div className="absolute inset-x-0 top-0 h-5 border-y-2 border-graphite/45 bg-mist/70 sm:h-7">
        <div className="absolute inset-x-0 top-1/2 -mt-px border-t-2 border-dashed border-graphite/45" />
      </div>
      <div className="absolute inset-x-[3%] top-7 flex justify-between sm:top-9">
        {LIGHTS.map((at) => (
          <RunwayLight key={at} progress={progress} at={at} />
        ))}
      </div>

      {/* A little below the edge, so the wheels stand on the runway and not on its outline. */}
      <div className="absolute -bottom-2 left-[14vw] aspect-320/118 w-[min(68vw,62svh,36rem)] sm:-bottom-3 sm:left-[24vw]">
        {!shouldReduceMotion &&
          DUST.map((place, index) => (
            <motion.span
              key={place}
              custom={index}
              variants={dustVariants}
              className={cn('absolute -bottom-1 aspect-square rounded-full border-2 border-graphite/50 bg-paper', place)}
            />
          ))}
        <motion.div
          variants={shouldReduceMotion ? undefined : takeOffVariants}
          // Turns about its main wheels, the way a plane lifts its nose.
          className="absolute inset-0 origin-[45%_95%]"
        >
          <motion.div style={shouldReduceMotion ? undefined : { x: taxi }} className="absolute inset-0 will-change-transform">
            <div className={cn('absolute inset-0', isComplete && 'motion-safe:animate-rumble')}>
              <motion.div
                variants={shouldReduceMotion ? undefined : speedLineVariants}
                className="absolute top-[45%] right-full h-[45%] w-[26%] origin-right"
              >
                <motion.div style={{ opacity: thrust }} className="relative size-full">
                  <span className="absolute top-0 right-2 h-0.5 w-3/5 rounded-full bg-graphite/45" />
                  <span className="absolute top-1/2 right-0 h-0.5 w-full rounded-full bg-graphite/35" />
                  <span className="absolute right-4 bottom-0 h-0.5 w-1/2 rounded-full bg-graphite/45" />
                </motion.div>
              </motion.div>
              <PlaneArt />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
