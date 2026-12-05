import { motion, useReducedMotion } from 'framer-motion'
import { Monitor, Smartphone } from 'lucide-react'
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaReact } from 'react-icons/fa'
import { SiJavascript, SiSupabase, SiTailwindcss, SiTypescript } from 'react-icons/si'
import { TbBrandReactNative } from 'react-icons/tb'

import imagePc from '../assets/image-pc.png'
import TechStackCarousel from './TechStackCarousel'

const Services = ({ darkMode = true }) => {
  const shouldReduceMotion = useReducedMotion()
  const services = [
    {
      icon: Monitor,
      title: 'Web Development',
      description: 'Building responsive and performant web applications using modern technologies.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Creating cross-platform mobile applications with seamless user experiences using Expo and React Native.'
    }
  ]

  const techStack = [
    { label: 'React Native', Icon: TbBrandReactNative, color: '#61DAFB' },
    { label: 'React.js', Icon: FaReact, color: '#61DAFB' },
    { label: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
    { label: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
    { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
    { label: 'Supabase', Icon: SiSupabase, color: '#3ECF8E' },
    { label: 'HTML', Icon: FaHtml5, color: '#E34F26' },
    { label: 'CSS', Icon: FaCss3Alt, color: '#1572B6' },
    { label: 'Git', Icon: FaGitAlt, color: '#F05032' },
    { label: 'GitHub', Icon: FaGithub, color: '#181717' }
  ]

  const revealInitial = shouldReduceMotion ? false : { opacity: 0, y: 12 }

  return (
    <section id="services" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={revealInitial}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2
            className={`mb-4 bg-linear-to-r bg-clip-text text-3xl font-bold text-transparent lg:text-4xl ${
              darkMode ? 'from-white to-gray-300' : 'from-gray-900 to-gray-600'
            }`}
          >
            Services
          </h2>
          <p className={`font-hand text-xl lg:text-2xl ${darkMode ? 'text-gray-100' : 'text-gray-600'}`}>
            What I offer
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: 'easeOut'
              }}
              viewport={{ once: true, amount: 0.2 }}
              className={`rounded-xl border p-6 transition-colors duration-150 sm:p-8 ${
                darkMode
                  ? 'border-gray-800/50 bg-[#18181B] hover:border-gray-700/70'
                  : 'border-gray-200/50 bg-white/50 hover:border-gray-300/70'
              }`}
            >
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-xl ${
                  darkMode
                    ? 'bg-linear-to-br from-[#232327] to-[#18181B]'
                    : 'bg-linear-to-br from-gray-100 to-gray-200'
                }`}
              >
                <service.icon
                  size={32}
                  className={darkMode ? 'text-gray-100' : 'text-gray-600'}
                />
              </div>
              <h3 className="mb-4 text-xl font-semibold">{service.title}</h3>
              <p className={`font-hand leading-relaxed ${darkMode ? 'text-gray-100' : 'text-gray-600'}`}>
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          <img
            src={imagePc}
            alt="Web and mobile development services"
            loading="lazy"
            className={`block h-auto w-full rounded-2xl border object-cover ${
              darkMode ? 'border-gray-800/60' : 'border-gray-200/70'
            }`}
          />
        </div>

        <div className="mt-12 text-center sm:mt-14">
          <h3 className={`mb-5 text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Tech Stack
          </h3>
          <TechStackCarousel items={techStack} darkMode={darkMode} />
        </div>
      </div>
    </section>
  )
}

export default Services
