import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, FileText, Send } from 'lucide-react'
import { SiGmail, SiLinkedin, SiX } from 'react-icons/si'
import LinkedInHeader from '../components/social/LinkedInHeader'
import XHeader from '../components/social/XHeader'
import ActionPreviewCard from '../components/ui/ActionPreviewCard'
import Button from '../components/ui/Button'
import HoverPreview from '../components/ui/HoverPreview'
import { site } from '../config/site'
import { socialPreviews } from '../data/social'
import { useIntro } from '../intro/useIntro'

const { linkedin, x } = socialPreviews

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  // Hold the entrance until the loader is dismissed, otherwise it plays unseen behind it.
  const { hasEntered } = useIntro()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-1rem)] items-center justify-center overflow-hidden px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:min-h-[85vh] lg:pt-36 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-gray-100/20 via-transparent to-gray-200/20 dark:from-gray-900/20 dark:to-gray-800/20"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.3, ease: 'easeOut' }}
        className="relative z-10 mx-auto w-full max-w-3xl space-y-5 pt-16 text-center sm:space-y-6 sm:pt-20"
      >
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
          <span className="inline-block bg-linear-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent dark:from-white dark:via-gray-200 dark:to-gray-400">
            Hi, I’m {site.name}
          </span>
        </h1>

        <p className="font-hand mx-auto max-w-xl text-lg leading-relaxed text-gray-600 lg:text-xl dark:text-gray-100">
          {site.tagline}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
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
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80"
              aria-describedby="linkedin-preview"
            >
              LinkedIn
            </Button>
          </HoverPreview>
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
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80"
              aria-describedby="x-preview"
            >
              Twitter
            </Button>
          </HoverPreview>
        </div>
      </motion.div>
    </section>
  )
}
