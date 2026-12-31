import { motion, useReducedMotion } from 'framer-motion'
import HeroActions from '../components/ui/HeroActions'
import LiquidLetters from '../components/ui/LiquidLetters'
import RisingWords from '../components/ui/RisingWords'
import ScrollCue from '../components/ui/ScrollCue'
import { site } from '../config/site'
import { heroLine } from '../data/about'
import { useIntro } from '../intro/useIntro'
import { JELLY_HIDDEN, JELLY_SHOWN, jellyTransition } from '../lib/jelly'

// The loader opens from the middle of the screen; the hero lands as the last stars rush past.
const HERO_DELAY = 0.75
// The name has many more letters than the watermark, so they rise faster and bulge more locally.
const HERO_LETTER_STAGGER = 0.035
const HERO_WAVE_PHASE = 0.18
const HERO_BULGE_RADIUS_PX = 120
const HERO_BULGE_SCALE = 0.12
// Then the tagline's words, the buttons one by one, and last the cue to scroll.
const TAGLINE_DELAY = HERO_DELAY + 0.35
const CUE_DELAY = HERO_DELAY + 1.5
const ACTIONS_DELAY = HERO_DELAY + 0.6

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  // Hold the entrance until the loader is dismissed, otherwise it plays unseen behind it.
  const { hasEntered } = useIntro()

  return (
    // At least a full screen tall, so About never shows until the visitor scrolls.
    <section
      id="home"
      className="group/hero relative flex min-h-svh items-center justify-center overflow-x-clip px-4 pt-32 pb-20 sm:px-6 sm:pt-36 sm:pb-24 lg:pb-32"
    >
      <motion.div
        initial={shouldReduceMotion ? false : JELLY_HIDDEN}
        animate={hasEntered ? JELLY_SHOWN : undefined}
        transition={shouldReduceMotion ? { duration: 0 } : jellyTransition(HERO_DELAY)}
        style={{ transformOrigin: '50% 100%' }}
        className="relative z-10 mx-auto w-full max-w-3xl space-y-5 pt-16 text-center sm:space-y-6 sm:pt-20"
      >
        {/* Same liquid letters as the footer watermark: they rise once the loader is gone, bob on a
            swell and bulge under the cursor. Solid colour: a clipped gradient can't span letters
            that each move on their own. */}
        <h1
          aria-label={`Hi, I’m ${site.name}`}
          className="text-3xl font-bold leading-tight text-ink transition-opacity duration-200 group-has-data-preview-open/hero:opacity-30 sm:text-4xl lg:text-5xl xl:text-6xl dark:text-white"
        >
          <LiquidLetters
            text={`Hi, I’m ${site.name}`}
            play={hasEntered}
            delay={HERO_DELAY}
            stagger={HERO_LETTER_STAGGER}
            wavePhase={HERO_WAVE_PHASE}
            bulgeRadius={HERO_BULGE_RADIUS_PX}
            bulgeScale={HERO_BULGE_SCALE}
          />
        </h1>

        <p className="font-hand mx-auto max-w-2xl text-xl leading-loose text-balance text-ink-muted transition-opacity duration-200 group-has-data-preview-open/hero:opacity-15 lg:text-2xl lg:leading-loose dark:text-gray-100">
          <RisingWords text={heroLine} play={hasEntered} delay={TAGLINE_DELAY} />
        </p>

        <HeroActions play={hasEntered} delay={ACTIONS_DELAY} />
      </motion.div>

      <ScrollCue
        href="#about"
        label="Scroll to About"
        play={hasEntered}
        delay={CUE_DELAY}
        className="absolute inset-x-0 bottom-2 z-10 mx-auto w-fit sm:bottom-6"
      />
    </section>
  )
}
