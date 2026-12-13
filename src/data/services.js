import mobileDark from '../assets/illustrations/mobile-development-dark@2x.webp'
import mobileLight from '../assets/illustrations/mobile-development-light@2x.webp'
import webDark from '../assets/illustrations/web-development-dark@2x.webp'
import webLight from '../assets/illustrations/web-development-light@2x.webp'

/**
 * @typedef {object} Service
 * @property {{ light: string, dark: string, alt: string }} illustration  one image per theme
 * @property {string} badge
 * @property {string} glow           Tailwind gradient classes for the hover glow
 * @property {string} title
 * @property {string} description
 * @property {string[]} highlights
 * @property {string[]} technologies  ids from data/tech.js
 */

/** @type {Service[]} */
export const services = [
  {
    illustration: {
      light: webLight,
      dark: webDark,
      alt: 'A web developer coding on a laptop beside a code editor, a browser, and the same site on a tablet and phone',
    },
    badge: 'Web',
    glow: 'from-sky-500/10 via-transparent to-cyan-500/5 dark:from-sky-400/10 dark:to-cyan-400/5',
    title: 'Web Development',
    description:
      'Building responsive, accessible, and high-performance web applications tailored to modern product standards.',
    highlights: [
      'Responsive UI & component architecture',
      'Fast, optimized builds & smooth motion',
      'Clean, maintainable TypeScript & APIs',
    ],
    technologies: ['react', 'typescript', 'tailwind', 'vite', 'supabase'],
  },
  {
    illustration: {
      light: mobileLight,
      dark: mobileDark,
      alt: 'A mobile developer holding a phone, with the same wallet app running on an iPhone and an Android phone',
    },
    badge: 'Mobile',
    glow: 'from-emerald-500/10 via-transparent to-teal-500/5 dark:from-emerald-400/10 dark:to-teal-400/5',
    title: 'Mobile Development',
    description:
      'Creating cross-platform iOS and Android applications with native-feeling interactions using Expo and React Native.',
    highlights: [
      'Cross-platform iOS & Android codebases',
      'Fluid gestures & intuitive navigation',
      'End-to-end Expo & EAS release workflows',
    ],
    technologies: ['reactNative', 'expo', 'typescript', 'nativewind', 'supabase'],
  },
]
