import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, FileText, Send } from 'lucide-react'
import { SiGmail, SiLinkedin, SiX } from 'react-icons/si'
import LinkedInHeader from '../components/social/LinkedInHeader'
import XHeader from '../components/social/XHeader'
import ActionPreviewCard from '../components/ui/ActionPreviewCard'
import Button from '../components/ui/Button'
import HoverPreview from '../components/ui/HoverPreview'
import LiquidLetters from '../components/ui/LiquidLetters'
import RisingWords from '../components/ui/RisingWords'
import ScrollCue from '../components/ui/ScrollCue'
import { site } from '../config/site'
import { socialPreviews } from '../data/social'
import { useIntro } from '../intro/useIntro'
import { JELLY_HIDDEN, JELLY_SHOWN, jellyTransition, popVariants } from '../lib/jelly'

const { linkedin, x } = socialPreviews
// The loader lifts off from the bottom up; the hero lands as it clears the middle of the screen.
const HERO_DELAY = 0.95
// The name has many more letters than the watermark, so they rise faster and bulge more locally.
const HERO_LETTER_STAGGER = 0.035
const HERO_WAVE_PHASE = 0.18
const HERO_BULGE_RADIUS_PX = 120
const HERO_BULGE_SCALE = 0.12
// Then the tagline's words, the buttons one by one, and last the cue to scroll.
const TAGLINE_DELAY = HERO_DELAY + 0.35
const CUE_DELAY = HERO_DELAY + 1.5
const actionsVariants = {
  hidden: {},
  shown: { transition: { delayChildren: HERO_DELAY + 0.6, staggerChildren: 0.09 } },
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  // Hold the entrance until the loader is dismissed, otherwise it plays unseen behind it.
  const { hasEntered } = useIntro()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-1rem)] items-center justify-center overflow-x-clip px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:min-h-[85vh] lg:pt-36 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-br from-gray-900/20 via-transparent to-gray-800/20 dark:block"
      />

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
          className="text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl xl:text-6xl dark:text-white"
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

        <p className="font-hand mx-auto max-w-xl text-lg leading-relaxed text-ink-muted lg:text-xl dark:text-gray-100">
          <RisingWords text={site.tagline} play={hasEntered} delay={TAGLINE_DELAY} />
        </p>

        <motion.div
          variants={actionsVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={hasEntered || shouldReduceMotion ? 'shown' : 'hidden'}
          className="flex flex-wrap justify-center gap-3"
        >
          <motion.div variants={popVariants} className="inline-flex">
            <HoverPreview
              id="cv-preview"
              href={site.resume.liveUrl}
              description="Open my live CV"
              card={
                <ActionPreviewCard
                  icon={<FileText aria-hidden="true" size={18} />}
                  title="My CV"
                  description="Explore my experience, projects, and skills."
                  action="Open live CV"
                  actionIcon={<ExternalLink aria-hidden="true" size={14} />}
                />
              }
            >
              <Button
                href={site.resume.liveUrl}
                external
                icon={<ExternalLink aria-hidden="true" size={16} />}
                aria-describedby="cv-preview"
              >
                View Live CV
              </Button>
            </HoverPreview>
          </motion.div>
          <motion.div variants={popVariants} className="inline-flex">
            <HoverPreview
              id="email-preview"
              href={`mailto:${site.emails.primary}`}
              external={false}
              description={`Send an email to ${site.emails.primary}`}
              card={
                <ActionPreviewCard
                  icon={<SiGmail aria-hidden="true" size={18} color="#EA4335" />}
                  title="Get in touch"
                  description={site.emails.primary}
                  action="Send an email"
                  actionIcon={<Send aria-hidden="true" size={14} />}
                />
              }
            >
              <Button
                href={`mailto:${site.emails.primary}`}
                icon={<SiGmail aria-hidden="true" size={16} color="#EA4335" />}
                aria-describedby="email-preview"
              >
                Email
              </Button>
            </HoverPreview>
          </motion.div>
          <motion.div variants={popVariants} className="inline-flex">
            <HoverPreview
              id="linkedin-preview"
              href={site.social.linkedin}
              description={`LinkedIn: ${linkedin.name}, ${linkedin.headline}`}
              images={[linkedin.banner, linkedin.avatar]}
              card={<LinkedInHeader profile={linkedin} />}
            >
              <Button
                href={site.social.linkedin}
                external
                icon={<SiLinkedin aria-hidden="true" size={16} color="#0A66C2" />}
                aria-describedby="linkedin-preview"
              >
                LinkedIn
              </Button>
            </HoverPreview>
          </motion.div>
          <motion.div variants={popVariants} className="inline-flex">
            <HoverPreview
              id="x-preview"
              href={site.social.x}
              description={`X: ${x.name} ${x.handle}, ${x.headline}`}
              images={[x.banner, x.avatar]}
              card={<XHeader profile={x} />}
            >
              <Button
                href={site.social.x}
                external
                icon={<SiX aria-hidden="true" size={16} />}
                aria-describedby="x-preview"
              >
                Twitter
              </Button>
            </HoverPreview>
          </motion.div>
        </motion.div>
      </motion.div>

      <ScrollCue
        href="#services"
        label="Scroll to Services"
        play={hasEntered}
        delay={CUE_DELAY}
        className="absolute inset-x-0 bottom-2 z-10 mx-auto w-fit sm:bottom-4"
      />
    </section>
  )
}
