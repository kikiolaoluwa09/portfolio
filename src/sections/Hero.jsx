import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SiGmail, SiLinkedin } from 'react-icons/si'
import profileImage from '../assets/profile.jpg'
import Button from '../components/ui/Button'
import { site } from '../config/site'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[85vh]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-gray-100/20 via-transparent to-gray-200/20 dark:from-gray-900/20 dark:to-gray-800/20"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div className="order-2 space-y-6 text-center lg:order-1 lg:text-left">
          <h1 className="text-4xl font-bold leading-tight lg:text-5xl xl:text-6xl">
            <span className="inline-block bg-linear-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent dark:from-white dark:via-gray-200 dark:to-gray-400">
              Hi, I’m {site.name}
            </span>
          </h1>

          <p className="font-hand mx-auto max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0 lg:text-xl dark:text-gray-100">
            {site.tagline}
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href={site.resume.liveUrl} external icon={<ExternalLink aria-hidden="true" size={16} />}>
              View Live CV
            </Button>
            <Button
              href={`mailto:${site.emails.primary}`}
              icon={<SiGmail aria-hidden="true" size={16} color="#EA4335" />}
            >
              Email
            </Button>
            <Button
              href={site.social.linkedin}
              external
              icon={<SiLinkedin aria-hidden="true" size={16} color="#0A66C2" />}
            >
              LinkedIn
            </Button>
          </div>
        </div>

        <div className="hidden justify-center lg:order-2 lg:flex">
          <div className="relative h-112 w-96 overflow-hidden rounded-2xl bg-linear-to-br from-gray-100 to-gray-300 shadow-2xl dark:bg-black dark:bg-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-br from-gray-200/20 to-gray-400/20 dark:from-gray-600/20 dark:to-gray-800/20"
            />
            <div className="relative z-10 flex h-full w-full items-center justify-center p-2">
              <img
                src={profileImage}
                alt={site.name}
                fetchPriority="high"
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
