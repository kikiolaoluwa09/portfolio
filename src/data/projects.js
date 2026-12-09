/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {Array<keyof typeof import('./tech').tech>} technologies
 * @property {string} [githubUrl]
 * @property {string} [liveUrl]
 */

/** @type {Project[]} */
export const projects = [
  {
    title: 'SABIGUY',
    description:
      'Collaborated as one of the React Native developers on a cross-functional team to develop and ship Sabiguy, an on-demand logistics and services platform now live on Google Play.',
    technologies: ['typescript', 'expo', 'nativewind', 'zustand', 'eas'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.sabiguy.mobile',
  },
  {
    title: 'FOOD DELIVERY MOBILE APP',
    description:
      'Built a polished, TypeScript-first food-delivery mobile prototype using Expo (React Native) demonstrating end-to-end app design: reusable, typed UI components, responsive layouts, and client-side state management for smooth user interaction.',
    technologies: ['typescript', 'expo', 'nativewind', 'zustand'],
    githubUrl: 'https://github.com/kikiolaoluwa09/food-delivery-app-',
  },
  {
    title: 'HABIT TRACKING MOBILE APP',
    description:
      'Built a TypeScript-first habit-tracking mobile prototype demonstrating end-to-end app design: reusable, typed components, predictable state management, and persistent storage for habits and completion data.',
    technologies: ['typescript', 'reactNative', 'contextApi', 'modular'],
    githubUrl: 'https://github.com/kikiolaoluwa09/Habit-Tracking-App',
  },
  {
    title: 'FULLSTACK THREADS CLONE (SOCIAL FEED MOBILE APP)',
    description:
      'Built a mobile clone of a social feed platform using React Native and TypeScript with Supabase backend. Developed reusable UI components, responsive layouts, and thread-style feed interactions, demonstrating component structuring, state management, and mobile-first design principles.',
    technologies: ['typescript', 'reactNative', 'supabase', 'nativewind', 'zustand'],
    githubUrl: 'https://github.com/kikiolaoluwa09/threads-clone',
  },
  {
    title: 'NETFLIX-STYLE STREAMING WEB UI',
    description:
      'Built a responsive Netflix-style streaming UI using React and Vite, focused on modern, component-driven development. Developed modular UI components (media cards, hero banners) and implemented a clear folder structure with tooling for clean code and fast builds.',
    technologies: ['react', 'vite', 'javascript', 'html', 'css', 'eslint'],
    githubUrl: 'https://github.com/kikiolaoluwa09/Netflix-Clone-Reactjs',
  },
  {
    title: 'REX HEALTH MARKETING WEBSITE',
    description:
      'Built a responsive marketing website for a healthcare startup, collaborating with senior developers using React, JavaScript, Tailwind CSS, and other React libraries.',
    technologies: ['react', 'vite', 'javascript', 'html', 'tailwind'],
    liveUrl: 'https://myrexhealth.com/',
  },
]
