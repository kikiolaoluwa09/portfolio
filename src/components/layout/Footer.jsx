import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Download, Heart } from 'lucide-react'
import { useRef } from 'react'
import { SiGmail, SiLinkedin, SiX } from 'react-icons/si'
import { site } from '../../config/site'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import TechIcon from '../ui/TechIcon'

const linkClass =
  'inline-flex min-w-0 items-center gap-2 transition-colors text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white'

const columnHeadingClass =
  'mb-4 text-xs font-medium uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400'

const contactEmails = [site.emails.secondary, site.emails.primary]

const socialLinks = [
  { label: 'GitHub', href: site.social.github, icon: <TechIcon id="github" className="text-base" /> },
  { label: 'LinkedIn', href: site.social.linkedin, icon: <SiLinkedin aria-hidden="true" size={16} color="#0A66C2" /> },
  { label: 'X', href: site.social.x, icon: <SiX aria-hidden="true" size={16} /> },
]

function BrandWatermark({ text }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[28%] select-none whitespace-nowrap text-center font-heading text-[clamp(6rem,38vw,40rem)] font-bold leading-[0.8] tracking-[-0.08em] text-gray-900/[0.07] dark:text-white/[0.08]"
    >
      {[...text].map((letter, index) => (
        <span key={index} className="inline-block overflow-hidden">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: '110%' }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.09, ease: 'easeOut' }
            }
            className="inline-block"
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-gray-200 bg-white/80 px-4 py-10 sm:px-6 sm:py-12 dark:border-gray-800 dark:bg-transparent">
      <BrandWatermark text={site.brand} />

      <Reveal
        amount={0.1}
        className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-10 sm:min-h-[19rem] sm:gap-12"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-heading text-3xl font-bold tracking-tight">{site.brand}</p>
            <div className="mt-8 max-w-sm">
              <h3 className="mb-3 text-xl font-bold">Let's Connect</h3>
              <p className="font-hand text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                I'm always open to discussing new opportunities and interesting projects.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            <div className="min-w-0">
              <h4 className={columnHeadingClass}>Contact</h4>
              <ul className="flex flex-col items-start gap-3 text-sm">
                {contactEmails.map((email) => (
                  <li key={email} className="min-w-0">
                    <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                      <SiGmail aria-hidden="true" className="shrink-0" size={16} color="#EA4335" />
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={columnHeadingClass}>Social</h4>
              <ul className="flex flex-col items-start gap-3 text-sm">
                {socialLinks.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {icon}
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={columnHeadingClass}>Resume</h4>
              <Button
                href={site.resume.pdfUrl}
                download={site.resume.pdfFileName}
                icon={<Download aria-hidden="true" size={16} />}
                className="text-sm"
              >
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-gray-200 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
          <p className="font-hand flex flex-wrap items-center gap-2 text-gray-600 dark:text-gray-400">
            <span>Made with</span>
            <Heart aria-label="love" size={16} className="text-red-500" />
            <span>by {site.name}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </p>
        </div>
      </Reveal>
    </footer>
  )
}
