import { MobileIllustration, WebIllustration } from '../components/ui/ServiceIllustrations'

export const services = [
  {
    Illustration: WebIllustration,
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
    Illustration: MobileIllustration,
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
