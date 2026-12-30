import codvedaLogo from '../assets/companies/codveda.png'
import rexHealthLogo from '../assets/companies/rex-health.png'
import kudaIcon from '../assets/projects/kuda/icon.png'
import sabiguyIcon from '../assets/projects/sabiguy/icon.jpg'

/** App icons and company logos that can stand beside a name, as technologies from `tech.js` can. */
export const appLogos = {
  kuda: kudaIcon,
  sabiguy: sabiguyIcon,
  codveda: codvedaLogo,
  rexHealth: rexHealthLogo,
}

/**
 * Text with logos in it. A plain string, or words with the logos that go in front of them: ids from
 * `tech.js` or `appLogos`. Keep punctuation inside the same part as the word it follows.
 *
 * @typedef {string | { logos: string[], text: string }} TextPart
 */
