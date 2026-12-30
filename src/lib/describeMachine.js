const SYSTEMS = [
  [/Android/, 'Android'],
  [/iPhone|iPad/, 'iOS'],
  [/Windows/, 'Windows'],
  [/Mac/, 'macOS'],
  [/CrOS/, 'ChromeOS'],
  [/Linux/, 'Linux'],
]
// Order matters: Edge and Opera also call themselves Chrome, and Chrome calls itself Safari.
const BROWSERS = [
  [/Edg/, 'Edge'],
  [/OPR/, 'Opera'],
  [/Firefox|FxiOS/, 'Firefox'],
  [/Chrome|CriOS/, 'Chrome'],
  [/Safari/, 'Safari'],
]

const match = (list, text) => list.find(([pattern]) => pattern.test(text))?.[1]

/**
 * The visitor's own browser, system and screen in words, such as "Chrome on Windows, 1920 × 1080".
 * It is only shown back to them: nothing is stored or sent.
 */
export function describeMachine() {
  const { userAgent } = navigator
  const where = [match(BROWSERS, userAgent), match(SYSTEMS, userAgent)].filter(Boolean).join(' on ')
  const size = `${window.screen.width} × ${window.screen.height}`
  return where ? `${where}, ${size}` : size
}
