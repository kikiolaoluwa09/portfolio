import { Bot, Infinity as InfinityLoop, IterationCw } from 'lucide-react'
import { FaDatabase, FaReact } from 'react-icons/fa'
import {
  SiAndroid,
  SiBitbucket,
  SiCss3,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReactquery,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiZod,
} from 'react-icons/si'
import { TbBrandReactNative } from 'react-icons/tb'
import AppStoreIcon from '../components/ui/AppStoreIcon'
import PlayStoreIcon from '../components/ui/PlayStoreIcon'
import RequestlyIcon from '../components/ui/RequestlyIcon'

/**
 * Registry of every technology shown on the site, keyed by a stable id.
 * `className` sets the brand color. Brands too pale to read on the light theme use a deeper
 * shade there and keep the real color in dark mode; monochrome brands get a dark-mode override.
 * `isAppIcon` marks a logo with its own background, which fills its tile.
 * Class strings must stay literal so Tailwind can detect them.
 */
export const tech = {
  typescript: { label: 'TypeScript', Icon: SiTypescript, className: 'text-[#3178C6]' },
  javascript: { label: 'JavaScript', Icon: SiJavascript, className: 'text-[#8A6D00] dark:text-[#F7DF1E]' },
  html: { label: 'HTML', Icon: SiHtml5, className: 'text-[#E34F26]' },
  css: { label: 'CSS', Icon: SiCss3, className: 'text-[#1572B6]' },
  react: { label: 'React', Icon: FaReact, className: 'text-[#087EA4] dark:text-[#61DAFB]' },
  reactNative: { label: 'React Native', Icon: TbBrandReactNative, className: 'text-[#087EA4] dark:text-[#61DAFB]' },
  expo: { label: 'Expo (React Native)', Icon: SiExpo, className: 'text-[#000020] dark:text-white' },
  eas: { label: 'Expo (EAS)', Icon: SiExpo, className: 'text-[#000020] dark:text-white' },
  nativewind: { label: 'NativeWind', Icon: SiTailwindcss, className: 'text-[#0E7490] dark:text-[#06B6D4]' },
  tailwind: { label: 'Tailwind CSS', Icon: SiTailwindcss, className: 'text-[#0E7490] dark:text-[#06B6D4]' },
  zustand: { label: 'Zustand', Icon: FaDatabase, className: 'text-[#826E56]' },
  tanstackQuery: { label: 'TanStack Query', Icon: SiReactquery, className: 'text-[#C2314A] dark:text-[#FF4154]' },
  firebase: { label: 'Firebase', Icon: SiFirebase, className: 'text-[#B45309] dark:text-[#FFCA28]' },
  supabase: { label: 'Supabase', Icon: SiSupabase, className: 'text-[#1F7A53] dark:text-[#3ECF8E]' },
  node: { label: 'Node.js', Icon: SiNodedotjs, className: 'text-[#3F7A33] dark:text-[#5FA04E]' },
  express: { label: 'Express.js', Icon: SiExpress, className: 'text-[#000000] dark:text-white' },
  postgresql: { label: 'PostgreSQL', Icon: SiPostgresql, className: 'text-[#4169E1] dark:text-[#7C9BFF]' },
  prisma: { label: 'Prisma', Icon: SiPrisma, className: 'text-[#2D3748] dark:text-white' },
  zod: { label: 'Zod', Icon: SiZod, className: 'text-[#3E67B1] dark:text-[#6D9BEF]' },
  jwt: { label: 'JWT', Icon: SiJsonwebtokens, className: 'text-[#000000] dark:text-white' },
  postman: { label: 'Postman', Icon: SiPostman, className: 'text-[#D9480F] dark:text-[#FF6C37]' },
  requestly: { label: 'Requestly', Icon: RequestlyIcon },
  vite: { label: 'Vite', Icon: SiVite, className: 'text-[#646CFF]' },
  git: { label: 'Git', Icon: SiGit, className: 'text-[#F05032]' },
  android: { label: 'Android', Icon: SiAndroid, className: 'text-[#1F8A4C] dark:text-[#3DDC84]' },
  appStore: { label: 'App Store', Icon: AppStoreIcon, isAppIcon: true },
  googlePlay: { label: 'Google Play', Icon: PlayStoreIcon },
  googleMaps: { label: 'Google Maps', Icon: SiGooglemaps, className: 'text-[#4285F4]' },
  github: { label: 'GitHub', Icon: SiGithub, className: 'text-[#181717] dark:text-[#F0F6FC]' },
  bitbucket: { label: 'Bitbucket', Icon: SiBitbucket, className: 'text-[#0052CC] dark:text-[#4C9AFF]' },
  // Ways of working have no brand logo, so they use UI icons, sized like the logos.
  cicd: { label: 'CI/CD', Icon: InfinityLoop, className: 'size-[1em] text-[#0F766E] dark:text-[#2DD4BF]' },
  agile: { label: 'Agile Scrum', Icon: IterationCw, className: 'size-[1em] text-[#1D5FBF] dark:text-[#7CB4FF]' },
  aiAssisted: { label: 'AI-assisted development', Icon: Bot, className: 'size-[1em] text-[#B45309] dark:text-[#FBBF24]' },
}

/**
 * Technologies featured in the About tech-stack carousel. Tools and ways of working, never stores or
 * platforms. A pair shares one chip, the second logo tucked under the first.
 *
 * @type {Array<keyof typeof tech | [keyof typeof tech, keyof typeof tech]>}
 */
export const coreStack = [
  'reactNative',
  'expo',
  'react',
  'javascript',
  'typescript',
  'tailwind',
  'node',
  'express',
  'postgresql',
  'prisma',
  'zod',
  'jwt',
  ['postman', 'requestly'],
  'supabase',
  'html',
  'css',
  'git',
  ['github', 'bitbucket'],
  'eas',
  'cicd',
  'agile',
  'aiAssisted',
]
