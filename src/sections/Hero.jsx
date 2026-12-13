import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SiGmail, SiLinkedin, SiX } from 'react-icons/si'
import LinkedInHeader from '../components/social/LinkedInHeader'
import SocialPreview from '../components/social/SocialPreview'
import XHeader from '../components/social/XHeader'
import Button from '../components/ui/Button'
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
        transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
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
          <Button href={site.resume.liveUrl} external icon={<ExternalLink aria-hidden="true" size={16} />}>
            View Live CV
          </Button>
          <Button
            href={`mailto:${site.emails.primary}`}
            icon={<SiGmail aria-hidden="true" size={16} color="#EA4335" />}
          >
            Email
          </Button>
          <SocialPreview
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
          </SocialPreview>
          <SocialPreview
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
              X
            </Button>
          </SocialPreview>
        </div>
      </motion.div>
    </section>
  )
}
