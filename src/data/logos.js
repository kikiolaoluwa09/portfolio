import landmarkLogo from '../assets/about/landmark-university.webp'
import codvedaLogo from '../assets/companies/codveda.png'
import pitchersLogo from '../assets/companies/pitchers.svg'
import rexHealthLogo from '../assets/companies/rex-health.png'
import kudaIcon from '../assets/projects/kuda/icon.png'
import sabiguyIcon from '../assets/projects/sabiguy/icon.jpg'

/** App icons and company logos that can stand beside a name, as technologies from `tech.js` can. */
export const appLogos = {
  kuda: kudaIcon,
  sabiguy: sabiguyIcon,
  pitchers: pitchersLogo,
  codveda: codvedaLogo,
  rexHealth: rexHealthLogo,
  landmark: landmarkLogo,
}

/**
 * Text with logos in it. A plain string, or words with the logos that go in front of them: ids from
 * `tech.js` or `appLogos`. Keep punctuation inside the same part as the word it follows.
 *
 * @typedef {string | { logos: string[], text: string }} TextPart
 */
