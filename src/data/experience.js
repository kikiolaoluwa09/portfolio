/**
 * @typedef {Object} Role
 * @property {string} title
 * @property {string} company
 * @property {string} [logo] id from `data/logos.js`; without one its initial is shown
 * @property {string} [productLogo] the product built there, a smaller tile tucked under the logo
 * @property {string} [place]
 * @property {boolean} [isCurrent]
 * @property {string} period
 * @property {string} [description]
 * @property {string[]} achievements
 */

/** Newest first. Keep Kuda's wording to general feature names. @type {Role[]} */
export const experience = [
  {
    title: 'Mobile Engineering Intern',
    company: 'Kuda Microfinance Bank',
    logo: 'kuda',
    period: 'August 2026 – October 2026',
    description:
      'Worked in a large, live React Native codebase behind Kuda’s business and POS apps, where businesses register, sell and manage their accounts.',
    achievements: [
      'Contributed to the Kuda Business and POS apps in React Native and TypeScript, across business registration, sales mode and account profiles.',
      'Improved key user journeys in both apps with 10+ reusable components, keeping screens consistent.',
      'Tracked down and fixed 15+ interface and state bugs on physical Android devices, working in Agile sprints.',
    ],
  },
  {
    title: 'Mobile App Developer',
    company: 'Pitchers International',
    logo: 'pitchers',
    productLogo: 'sabiguy',
    place: 'Remote',
    isCurrent: true,
    period: 'March 2026 – Present',
    description: 'I build and maintain the company’s React Native apps with other mobile engineers.',
    achievements: [
      'Helped build and launch SabiGuy, the company’s first mobile app, on Google Play and the App Store.',
      'Built the service-user screens, from booking to live tracking with Google Maps.',
      'Integrated live Paystack payments, including failed-payment retries and confirmation states.',
      'Cut repeated network calls so screens load with less waiting.',
    ],
  },
  {
    title: 'Frontend Engineering Intern',
    company: 'Codveda',
    logo: 'codveda',
    place: 'Remote',
    period: 'September 2025 – October 2025',
    achievements: [
      'Built 5+ responsive, mobile-first pages from reusable React components.',
      'Connected REST APIs, with loading and error states.',
    ],
  },
  {
    title: 'Frontend Engineering Intern',
    company: 'Rex Health',
    logo: 'rexHealth',
    place: 'Remote',
    period: 'June 2025 – September 2025',
    achievements: [
      'Built responsive pages in React and Tailwind CSS with senior developers, for phones and tablets.',
      'Fixed 20+ layout and rendering bugs across the site.',
    ],
  },
]
