import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { SiGithub, SiGmail, SiLinkedin } from 'react-icons/si'
import { useRef } from 'react'
import AnimatedButton from './AnimatedButton'
import FlaticonIcon from './FlaticonIcon'

const Footer = ({ darkMode = true }) => {
  const shouldReduceMotion = useReducedMotion()
  const footerRef = useRef(null)
  const footerInView = useInView(footerRef, { once: true, amount: 0.05 })
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-600'
  const linkText = darkMode
    ? 'text-gray-300 hover:text-white'
    : 'text-gray-700 hover:text-gray-950'
  const sectionHeading = darkMode ? 'text-gray-400' : 'text-gray-500'

  return (
    <footer
      ref={footerRef}
      className={`relative isolate overflow-hidden border-t px-4 py-10 sm:px-6 sm:py-12 ${
        darkMode
          ? 'border-gray-800 bg-transparent'
          : 'border-gray-200 bg-white/80'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[28%] select-none whitespace-nowrap text-center font-dynapuff text-[clamp(6rem,38vw,40rem)] font-bold leading-[0.8] tracking-[-0.08em] ${
          darkMode ? 'text-white/[0.08]' : 'text-gray-900/[0.07]'
        }`}
      >
        {'Kuks'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: '110%' }}
              animate={
                shouldReduceMotion || footerInView
                  ? { opacity: 1, y: 0 }
                  : undefined
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.09,
                ease: 'easeOut',
              }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          </span>
        ))}
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 mx-auto flex min-h-[20rem] max-w-6xl flex-col justify-between gap-12 sm:min-h-[21rem]"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-dynapuff text-3xl font-bold tracking-tight">Kuks</p>
            <div className="mt-8 max-w-sm">
              <h3 className="font-heading mb-3 text-xl font-bold">Let's Connect</h3>
              <p className={`font-hand text-sm leading-relaxed ${mutedText}`}>
                I'm always open to discussing new opportunities and interesting projects.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            <div className="min-w-0">
              <h4 className={`mb-4 text-xs font-medium uppercase tracking-[0.16em] ${sectionHeading}`}>
                Contact
              </h4>
              <div className="flex flex-col items-start gap-3 text-sm">
                <a
                  href="mailto:kikola0409@gmail.com"
                  className={`inline-flex min-w-0 items-center gap-2 break-all transition-colors ${linkText}`}
                >
                  <SiGmail aria-hidden="true" className="shrink-0" size={16} color="#EA4335" />
                  kikola0409@gmail.com
                </a>
                <a
                  href="mailto:adeniran.kikiolaoluwa0409@gmail.com"
                  className={`inline-flex min-w-0 items-center gap-2 break-all transition-colors ${linkText}`}
                >
                  <SiGmail aria-hidden="true" className="shrink-0" size={16} color="#EA4335" />
                  adeniran.kikiolaoluwa0409@gmail.com
                </a>
              </div>
            </div>

            <div>
              <h4 className={`mb-4 text-xs font-medium uppercase tracking-[0.16em] ${sectionHeading}`}>
                Social
              </h4>
              <div className="flex flex-col items-start gap-3 text-sm">
                <a
                  href="https://github.com/kikiolaoluwa09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 transition-colors ${linkText}`}
                >
                  <SiGithub
                    aria-hidden="true"
                    size={16}
                    style={{ color: darkMode ? '#fff' : '#181717' }}
                  />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/kikiolaoluwa-adeniran-bb1b91336/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 transition-colors ${linkText}`}
                >
                  <SiLinkedin aria-hidden="true" size={16} color="#0A66C2" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className={`mb-4 text-xs font-medium uppercase tracking-[0.16em] ${sectionHeading}`}>
                Resume
              </h4>
              <AnimatedButton
                as="a"
                darkMode={darkMode}
                href="/Adeniran Kikiolaoluwa Resume.pdf"
                download="Adeniran_Kikiolaoluwa_Resume.pdf"
                icon={<FlaticonIcon name="download" />}
                className="text-sm"
              >
                Download PDF
              </AnimatedButton>
            </div>
          </div>
        </div>

        <div className={`flex flex-col gap-3 border-t pt-5 text-sm sm:flex-row sm:items-center sm:justify-between ${
          darkMode ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className={`font-hand flex flex-wrap items-center gap-2 ${mutedText}`}>
            <span>Made with</span>
            <Heart aria-hidden="true" size={16} className="text-red-500" />
            <span>by Kikiolaoluwa Adeniran</span>
            <span className="hidden sm:inline">·</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
