import { motion, useReducedMotion } from 'framer-motion'
import { SiGmail, SiLinkedin } from 'react-icons/si'
import image from '../assets/profile.jpg'
import AnimatedButton from './AnimatedButton'
import FlaticonIcon from './FlaticonIcon'

const Hero = ({ darkMode = true }) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[85vh]"
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-linear-to-br ${
          darkMode
            ? 'from-gray-900/20 via-transparent to-gray-800/20'
            : 'from-gray-100/20 via-transparent to-gray-200/20'
        }`}
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div className="order-2 space-y-6 text-center lg:order-1 lg:text-left">
          <h1 className="text-4xl font-bold leading-tight lg:text-5xl xl:text-6xl">
            <span
              className={`inline-block bg-linear-to-r bg-clip-text text-transparent ${
                darkMode
                  ? 'from-white via-gray-200 to-gray-400'
                  : 'from-gray-900 via-gray-700 to-gray-500'
              }`}
            >
              Hi, I’m Kikiolaoluwa Adeniran
            </span>
          </h1>

          <p
            className={`font-hand mx-auto max-w-xl text-lg leading-relaxed lg:mx-0 lg:text-xl ${
              darkMode ? 'text-gray-100' : 'text-gray-600'
            }`}
          >
            Mobile Engineer, i build cool things for fun.
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <AnimatedButton
              as="a"
              darkMode={darkMode}
              href="https://docs.google.com/document/d/1lhrN4YcKN9zhI0IGsIJ_JiCU-7XTnemP/edit?usp=sharing&ouid=108396963589868374345&rtpof=true&sd=true"
              target="_blank"
              rel="noopener noreferrer"
              icon={<FlaticonIcon name="download" />}
            >
              View Live CV
            </AnimatedButton>

            <AnimatedButton
              as="a"
              darkMode={darkMode}
              href="mailto:adeniran.kikiolaoluwa0409@gmail.com"
              icon={<SiGmail size={16} color="#EA4335" />}
            >
              Email
            </AnimatedButton>

            <AnimatedButton
              as="a"
              darkMode={darkMode}
              href="https://www.linkedin.com/in/kikiolaoluwa-adeniran-bb1b91336/"
              target="_blank"
              rel="noopener noreferrer"
              icon={<SiLinkedin size={16} color="#0A66C2" />}
            >
              LinkedIn
            </AnimatedButton>
          </div>
        </div>

        <div className="hidden justify-center lg:order-2 lg:flex">
          <div
            className={`relative h-80 w-72 overflow-hidden rounded-2xl shadow-2xl sm:h-96 sm:w-80 lg:h-112 lg:w-96 ${
              darkMode ? 'bg-black' : 'bg-linear-to-br from-gray-100 to-gray-300'
            }`}
          >
            <div
              aria-hidden="true"
              className={`absolute inset-0 ${
                darkMode
                  ? 'bg-linear-to-br from-gray-600/20 to-gray-800/20'
                  : 'bg-linear-to-br from-gray-200/20 to-gray-400/20'
              }`}
            />
            <div className="relative z-10 flex h-full w-full items-center justify-center p-2">
              <img
                src={image}
                alt="Kikiolaoluwa Adeniran"
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
