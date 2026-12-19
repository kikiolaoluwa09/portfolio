import { FaDatabase, FaFolderOpen, FaReact } from 'react-icons/fa'
import {
  SiCss3,
  SiEslint,
  SiExpo,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { TbBrandReactNative } from 'react-icons/tb'

/**
 * Registry of every technology shown on the site, keyed by a stable id.
 * `className` sets the brand color. Brands too pale to read on the light theme use a deeper
 * shade there and keep the real color in dark mode; monochrome brands get a dark-mode override.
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
  zustand: { label: 'Zustand/Context', Icon: FaDatabase, className: 'text-[#826E56]' },
  contextApi: { label: 'Context-based state management', Icon: FaReact, className: 'text-[#087EA4] dark:text-[#61DAFB]' },
  modular: { label: 'Modular folder structure', Icon: FaFolderOpen, className: 'text-[#B45309] dark:text-[#F59E0B]' },
  supabase: { label: 'Supabase', Icon: SiSupabase, className: 'text-[#1F7A53] dark:text-[#3ECF8E]' },
  vite: { label: 'Vite', Icon: SiVite, className: 'text-[#646CFF]' },
  eslint: { label: 'ESLint', Icon: SiEslint, className: 'text-[#4B32C3]' },
  git: { label: 'Git', Icon: SiGit, className: 'text-[#F05032]' },
  github: { label: 'GitHub', Icon: SiGithub, className: 'text-[#181717] dark:text-[#F0F6FC]' },
}

/** Technologies featured in the Services tech-stack carousel. */
export const coreStack = [
  'reactNative',
  'react',
  'javascript',
  'typescript',
  'tailwind',
  'supabase',
  'html',
  'css',
  'git',
  'github',
]
