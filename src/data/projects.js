import rexHealthLogo from '../assets/companies/rex-health.png'
import foodHome from '../assets/projects/food-delivery/home.webp'
import foodSearch from '../assets/projects/food-delivery/search.webp'
import kudaFilter from '../assets/projects/kuda/filter.webp'
import kudaIcon from '../assets/projects/kuda/icon.png'
import kudaProfile from '../assets/projects/kuda/profile.webp'
import kudaSales from '../assets/projects/kuda/sales-history.webp'
import kudaTransaction from '../assets/projects/kuda/transaction.webp'
import kudaVirtualPos from '../assets/projects/kuda/virtual-pos.webp'
import sabiguyHome from '../assets/projects/sabiguy/home.webp'
import sabiguyIcon from '../assets/projects/sabiguy/icon.jpg'
import sabiguySignUp from '../assets/projects/sabiguy/sign-up.webp'
import sabiguyTracking from '../assets/projects/sabiguy/tracking.webp'
import sabiguyWallet from '../assets/projects/sabiguy/wallet.webp'

/**
 * One phone screen in a detail preview.
 * @typedef {Object} Screen
 * @property {string} src
 * @property {string} alt
 * @property {string} caption
 * @property {boolean} [isCropped] the picture stops partway down the screen, so the phone does too
 */

/**
 * @typedef {Object} LiveLink
 * @property {string} url
 * @property {string} label
 * @property {keyof typeof import('./tech').tech} [logo] without one, an external link icon
 */

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} [icon] app icon
 * @property {boolean} [isContributed] a company's product Kuks worked on with its team, tagged as such
 * @property {string} description
 * @property {string[]} points what the detail preview adds to the card
 * @property {Screen[]} screens
 * @property {string} [note] small print under the preview's points
 * @property {Array<keyof typeof import('./tech').tech>} technologies
 * @property {string} [githubUrl]
 * @property {LiveLink[]} [liveLinks] where to see or get the finished thing
 */

/** @type {Project[]} */
export const projects = [
  {
    title: 'SabiGuy',
    icon: sabiguyIcon,
    description:
      'SabiGuy lets people in Nigeria book rides, send packages and hire local service providers. I built the service-user side in React Native, including booking, live tracking and in-app payments.',
    points: [
      'Built the service-user screens, from booking to live tracking with Google Maps.',
      'Integrated live Paystack payments, including failed-payment retries and confirmation states.',
      'Cut repeated network calls so screens load with less waiting.',
    ],
    screens: [
      { src: sabiguyHome, alt: 'SabiGuy home screen with popular services and categories', caption: 'Home', isCropped: true },
      { src: sabiguyTracking, alt: 'SabiGuy map showing a driver’s route and arrival time', caption: 'Live tracking', isCropped: true },
      { src: sabiguyWallet, alt: 'SabiGuy wallet with a balance and recent payments', caption: 'Wallet', isCropped: true },
      { src: sabiguySignUp, alt: 'SabiGuy sign-up screen: book a service or start earning', caption: 'Sign up', isCropped: true },
    ],
    technologies: ['typescript', 'expo', 'nativewind', 'zustand'],
    liveLinks: [
      { url: 'https://play.google.com/store/apps/details?id=com.sabiguy.mobile', label: 'Google Play', logo: 'googlePlay' },
      { url: 'https://apps.apple.com/gb/app/sabiguy/id6823533596', label: 'App Store', logo: 'appStore' },
    ],
  },
  // Private details are painted over in the Kuda image files themselves. Never add an unedited
  // screenshot, and keep the wording to general feature names.
  {
    title: 'Kuda Business & POS',
    icon: kudaIcon,
    isContributed: true,
    description:
      'Kuda’s apps for business owners across Nigeria, from opening an account to taking payments. I worked in their large, live React Native codebase with the mobile team.',
    points: [
      'Shipped features across business registration, sales mode and account profiles, in a product where mistakes can affect people’s money.',
      'Built 10+ reusable TypeScript components, so new screens stayed consistent with the rest of the app.',
      'Tracked down and fixed 15+ interface and state bugs on physical Android devices, working to sprint deadlines.',
    ],
    screens: [
      { src: kudaProfile, alt: 'Business profile with names and account numbers blurred', caption: 'Profile' },
      { src: kudaSales, alt: 'Sales history list with amounts and times blurred', caption: 'Sales history' },
      { src: kudaTransaction, alt: 'Transaction details with the amount and references blurred', caption: 'Transaction' },
      { src: kudaFilter, alt: 'Filters for payment channel and date range', caption: 'Filters' },
      { src: kudaVirtualPos, alt: 'Virtual POS introduction listing its benefits', caption: 'Virtual POS' },
    ],
    note: 'Names, account numbers, amounts and references are blurred.',
    technologies: ['typescript', 'reactNative', 'firebase'],
  },
  {
    title: 'Food delivery',
    description:
      'A food ordering app with sign-in, menu search, category filters and a cart that prices customisations. Built with Expo Router, Zustand and Appwrite.',
    points: [
      'Search and category filters narrow the menu.',
      'The cart adds the price of each customisation to the total.',
      'Appwrite handles accounts and menu data.',
    ],
    screens: [
      { src: foodHome, alt: 'Food delivery home screen with burger, pizza and burrito offers', caption: 'Offers' },
      { src: foodSearch, alt: 'Food delivery search screen with category filters and menu items', caption: 'Search' },
    ],
    technologies: ['typescript', 'expo', 'nativewind', 'zustand'],
    githubUrl: 'https://github.com/kikiolaoluwa09/food-delivery-app-',
  },
  {
    title: 'Threads clone',
    description:
      'A social feed app with a Supabase backend: sign up, post with images, reply in threads and edit your profile.',
    points: [
      'Supabase handles accounts, posts and image uploads.',
      'TanStack Query fetches and caches the feed.',
    ],
    screens: [],
    technologies: ['typescript', 'reactNative', 'supabase', 'tanstackQuery'],
    githubUrl: 'https://github.com/kikiolaoluwa09/threads-clone',
  },
  {
    title: 'Rex Health',
    icon: rexHealthLogo,
    description: 'The marketing site for a healthcare startup, built with senior developers.',
    points: [
      'Built responsive pages in React and Tailwind CSS.',
      'Fixed layout and rendering bugs across the site.',
    ],
    screens: [],
    technologies: ['react', 'javascript', 'tailwind'],
    liveLinks: [{ url: 'https://myrexhealth.com/', label: 'Visit site' }],
  },
]
