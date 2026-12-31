import codvedaLogo from '../assets/companies/codveda.png'
import pitchersLogo from '../assets/companies/pitchers.svg'
import rexHealthLogo from '../assets/companies/rex-health.png'
import kudaIcon from '../assets/projects/kuda/icon.png'
import sabiguyIcon from '../assets/projects/sabiguy/icon.jpg'

/**
 * What the intro loader installs, bottom layer first. `until` is the share of loading (0..1) by
 * which the layer has landed.
 *
 * @type {{ id: 'fonts' | 'photos' | 'stack' | 'work' | 'glass', name: string, detail: string, until: number }[]}
 */
export const installSteps = [
  { id: 'fonts', name: 'fonts', detail: 'Commissioner, DynaPuff, Gochi Hand', until: 0.2 },
  { id: 'photos', name: 'photos', detail: 'snapshots from the camera roll', until: 0.42 },
  { id: 'stack', name: 'stack', detail: 'React Native, Expo, TypeScript and more', until: 0.7 },
  { id: 'work', name: 'work', detail: 'Kuda, SabiGuy and the rest', until: 0.87 },
  { id: 'glass', name: 'glass', detail: 'shaped to your screen', until: 1 },
]

/** Technologies printed on the phone's stack layer. @type {Array<keyof typeof import('./tech').tech>} */
export const installStack = [
  'reactNative',
  'expo',
  'typescript',
  'react',
  'javascript',
  'tailwind',
  'supabase',
  'tanstackQuery',
  'vite',
  'git',
  'html',
  'css',
]

/** Rows on the phone's work layer. Those without a logo show their initial. */
export const installWork = [
  { name: 'Kuda', icon: kudaIcon },
  { name: 'SabiGuy', icon: sabiguyIcon },
  { name: 'Pitchers Int’l', icon: pitchersLogo },
  { name: 'Codveda', icon: codvedaLogo },
  { name: 'Rex Health', icon: rexHealthLogo },
]

/**
 * Tiles circling the phone. Each flies into it when the layer named by `step` loads. They are
 * listed so that neighbours in the ring differ.
 *
 * @type {{ step: 'stack' | 'work', tech?: keyof typeof import('./tech').tech, icon?: string }[]}
 */
export const installTiles = [
  { step: 'stack', tech: 'reactNative' },
  { step: 'work', icon: kudaIcon },
  { step: 'stack', tech: 'typescript' },
  { step: 'stack', tech: 'supabase' },
  { step: 'work', tech: 'googlePlay' },
  { step: 'work', tech: 'android' },
  { step: 'stack', tech: 'expo' },
  { step: 'stack', tech: 'tailwind' },
  { step: 'work', icon: sabiguyIcon },
  { step: 'stack', tech: 'react' },
  { step: 'work', tech: 'appStore' },
  { step: 'stack', tech: 'git' },
  { step: 'work', tech: 'googleMaps' },
  { step: 'stack', tech: 'javascript' },
  { step: 'stack', tech: 'tanstackQuery' },
  { step: 'work', tech: 'github' },
]
