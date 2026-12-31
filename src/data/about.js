import illustrationDark from '../assets/illustrations/mobile-development-dark@2x.webp'
import illustrationLight from '../assets/illustrations/mobile-development-light@2x.webp'

/** @type {import('./logos').TextPart[]} */
export const heroLine = [
  'Mobile engineer. I’ve shipped',
  { logos: ['reactNative'], text: 'React Native' },
  'features and applications, from',
  { logos: ['kuda'], text: 'Kuda’s' },
  'business apps to',
  { logos: ['sabiguy'], text: 'SabiGuy' },
  'on',
  { logos: ['googlePlay'], text: 'Google Play' },
  'and the',
  { logos: ['appStore'], text: 'App Store.' },
]

/** @type {import('./logos').TextPart[]} */
export const aboutLead = [
  'I’m Kuks, a mobile engineer in Lagos. I build',
  { logos: ['appStore'], text: 'iOS' },
  'and',
  { logos: ['android'], text: 'Android' },
  'apps with',
  { logos: ['reactNative', 'expo', 'typescript'], text: 'React Native, Expo and TypeScript.' },
]

/** Short answers to what a recruiter looks for. @type {{ label: string, text: import('./logos').TextPart[] }[]} */
export const aboutFacts = [
  { label: 'Worked on', text: [{ logos: ['kuda'], text: 'Kuda’s' }, 'business and POS apps'] },
  { label: 'Helped launch', text: [{ logos: ['sabiguy'], text: 'SabiGuy' }] },
  { label: 'Studying', text: ['Computer Science at Landmark University'] },
  { label: 'Open to', text: ['Full-stack roles with a mobile focus: full-time, contract or internship'] },
]

export const aboutIllustration = {
  light: illustrationLight,
  dark: illustrationDark,
  alt: 'A mobile developer holding a phone, with the same wallet app running on an iPhone and an Android phone',
}
