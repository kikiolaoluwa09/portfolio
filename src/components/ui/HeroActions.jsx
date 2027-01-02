import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Send } from 'lucide-react'
import { SiGmail, SiLinkedin } from 'react-icons/si'
import { site } from '../../config/site'
import { socialPreviews } from '../../data/social'
import { popVariants } from '../../lib/jelly'
import LinkedInHeader from '../social/LinkedInHeader'
import ActionPreviewCard from './ActionPreviewCard'
import Button from './Button'
import DivingArrow from './DivingArrow'
import GoogleDocsIcon from './GoogleDocsIcon'
import HoverPreview from './HoverPreview'
import TechIcon from './TechIcon'

const { linkedin } = socialPreviews
const BUTTON_STAGGER_S = 0.07
// The first row steps back while a card from the row below opens over it.
const quietClass =
  'transition-[opacity,background-color] duration-200 group-has-[[data-preview-open]:not([data-preview-open=cv-preview])]/hero:opacity-15'

/**
 * The hero's links in two rows: the work and the CV lead, the profiles sit quietly below. They pop
 * in one by one once `play` turns true.
 *
 * @param {{ play: boolean, delay: number }} props `delay` is in seconds
 */
export default function HeroActions({ play, delay }) {
  const shouldReduceMotion = useReducedMotion()
  const listVariants = {
    hidden: {},
    shown: { transition: { delayChildren: delay, staggerChildren: BUTTON_STAGGER_S } },
  }

  return (
    <motion.div
      variants={listVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate={play || shouldReduceMotion ? 'shown' : 'hidden'}
      className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 pt-2 sm:gap-x-3"
    >
      <motion.div variants={popVariants} className="inline-flex">
        <Button href="#projects" variant="primary" icon={<DivingArrow />} className={quietClass}>
          View my work
        </Button>
      </motion.div>
      <motion.div variants={popVariants} className="inline-flex">
        <HoverPreview
          id="cv-preview"
          href={site.resume.liveUrl}
          description="Open my live CV"
          card={
            <ActionPreviewCard
              icon={<GoogleDocsIcon className="text-xl" />}
              title="My CV"
              description="Explore my experience, projects, and skills."
              action="Open live CV"
              actionIcon={<ExternalLink aria-hidden="true" size={14} />}
            />
          }
        >
          <Button
            size="xl"
            href={site.resume.liveUrl}
            external
            icon={<GoogleDocsIcon className="text-lg" />}
            aria-describedby="cv-preview"
            className={quietClass}
          >
            My CV
          </Button>
        </HoverPreview>
      </motion.div>
      {/* Ends the first row, so the profiles always start a new one. */}
      <span aria-hidden="true" className="h-0 basis-full" />
      <motion.div variants={popVariants} className="inline-flex">
        <HoverPreview
          id="github-preview"
          href={site.social.github}
          description="My code on GitHub"
          card={
            <ActionPreviewCard
              icon={<TechIcon id="github" className="text-lg" />}
              title="GitHub"
              description="The code behind my projects."
              action="Open GitHub"
              actionIcon={<ExternalLink aria-hidden="true" size={14} />}
            />
          }
        >
          <Button
            variant="ghost"
            href={site.social.github}
            external
            icon={<TechIcon id="github" className="text-base" />}
            aria-describedby="github-preview"
          >
            GitHub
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
            variant="ghost"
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
          id="email-preview"
          href={`mailto:${site.email}`}
          external={false}
          description={`Send an email to ${site.email}`}
          card={
            <ActionPreviewCard
              icon={<SiGmail aria-hidden="true" size={18} color="#EA4335" />}
              title="Get in touch"
              description={site.email}
              action="Send an email"
              actionIcon={<Send aria-hidden="true" size={14} />}
            />
          }
        >
          <Button
            variant="ghost"
            href={`mailto:${site.email}`}
            icon={<SiGmail aria-hidden="true" size={16} color="#EA4335" />}
            aria-describedby="email-preview"
          >
            Email
          </Button>
        </HoverPreview>
      </motion.div>
    </motion.div>
  )
}
