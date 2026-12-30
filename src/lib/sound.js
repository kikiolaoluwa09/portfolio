import { useSyncExternalStore } from 'react'
import { INTERACTIVE } from './interactive'
import { shuffleSounds } from './shuffleSounds'

// The only file that touches Ruido. It is fetched on the visitor's first press, because browsers
// allow no sound before one, so it never weighs on loading.

const STORAGE_KEY = 'soundOn'
const VOLUME = 0.3
// A press that already made its own sound doesn't also tap.
const ONE_PRESS_MS = 60
/** Marks the sound button, whose own press decides what happens. */
export const SOUND_TOGGLE_ATTRIBUTE = 'data-sound-toggle'

const listeners = new Set()
let engine = null
let loading = null
let shuffleHandle = null
let lastCueAt = -Infinity
let wantsSound = readPreference()

function readPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'false'
  } catch {
    return true // Storage unavailable: use the default.
  }
}

const notify = () => listeners.forEach((listener) => listener())
const isAudible = () => wantsSound && engine !== null

async function loadEngine() {
  const [ruido, kit, { glass, wood }] = await Promise.all([
    import('@anaarsonist/ruido'),
    import('@anaarsonist/ruido/layers'),
    import('@anaarsonist/ruido/themes'),
  ])
  ruido.setVolume(VOLUME)
  await ruido.unlock()
  const { air, knock, tick, thud, tone } = kit
  return {
    ...ruido,
    kit,
    themes: { dark: glass, light: wood },
    cues: {
      // A layer of the phone clicking into place.
      land: ruido.defineCue({ layers: [knock(190), tick(2400, { peak: 0.25 })] }),
      installed: 'success',
      // The phone breaking into stars: a breath outwards with a few high sparks.
      burst: ruido.defineCue({
        layers: [
          air(500, 4200, { attack: 0.12, decay: 0.8, peak: 0.35 }),
          ...[1175, 1568, 1976, 2637].map((frequency, i) =>
            tone({ frequency, offset: 0.12 + i * 0.13, decay: 0.5, peak: 0.1 }),
          ),
        ],
      }),
      // Flying through the name.
      fly: ruido.defineCue({ layers: [air(2600, 260, { attack: 0.35, decay: 0.75, peak: 0.55 })] }),

      // Snapshots: paper and card.
      pickUp: ruido.defineCue({ layers: [air(900, 2600, { attack: 0.02, decay: 0.09, peak: 0.24 }), tick(2100, { peak: 0.2 })] }),
      slot: ruido.defineCue({ layers: [tick(2700, { peak: 0.16 })], minInterval: 0.04 }),
      drop: ruido.defineCue({ layers: [thud(150, { peak: 0.3 }), tick(1600, { offset: 0.01, peak: 0.24 })] }),
      photo: ruido.defineCue({ layers: [air(1400, 2600, { attack: 0.02, decay: 0.1, peak: 0.2 }), tick(2300, { offset: 0.05, peak: 0.14 })] }),
      like: ruido.defineCue({
        layers: [
          tone({ frequency: 440, glideTo: 660, glideTime: 0.08, decay: 0.12, peak: 0.14 }),
          tone({ frequency: 880, offset: 0.09, decay: 0.2, peak: 0.1 }),
        ],
      }),
      unlike: ruido.defineCue({ layers: [tone({ frequency: 520, glideTo: 340, glideTime: 0.1, decay: 0.12, peak: 0.12 })] }),
      delete: ruido.defineCue({ layers: [air(2200, 300, { attack: 0.02, decay: 0.28, peak: 0.34 }), thud(110, { offset: 0.2, peak: 0.3 })] }),
      open: 'open',
      close: 'close',
      select: 'select',
      success: 'success',
      tap: 'tap',
      toggle: 'toggle',
      error: 'error',
      // A rubber band let go, for headings that wobble.
      boing: ruido.defineCue({ layers: [tone({ frequency: 210, glideTo: 330, glideTime: 0.09, decay: 0.16, peak: 0.12 })] }),
      heartbeat: ruido.defineCue({ layers: [thud(92, { peak: 0.4 }), thud(76, { offset: 0.17, peak: 0.3 })] }),
    },
  }
}

/** Call from a press. Safe to call again. */
function unlockSound() {
  loading ??= loadEngine()
    .then((loaded) => {
      engine = loaded
      notify()
    })
    .catch((error) => {
      loading = null // So the next press can try again.
      if (import.meta.env.DEV) console.warn('[sound] Could not start', error)
    })
  return loading
}

/** Turns sound on with the visitor's first press anywhere, unless they switched it off before. */
export function unlockSoundOnFirstPress() {
  const handlePress = (event) => {
    if (event.target instanceof Element && event.target.closest(`[${SOUND_TOGGLE_ATTRIBUTE}]`)) return
    stop()
    if (wantsSound) unlockSound()
  }
  const stop = () => {
    document.removeEventListener('pointerup', handlePress)
    document.removeEventListener('keydown', handlePress)
  }
  document.addEventListener('pointerup', handlePress)
  document.addEventListener('keydown', handlePress)
  return stop
}

/**
 * Every link and button taps when pressed. `data-cue` on one picks another cue, and a component
 * that plays its own cue in the same press replaces the tap.
 */
export function startPressSounds() {
  const handleClick = (event) => {
    const control = event.target instanceof Element && event.target.closest(INTERACTIVE)
    if (!control || performance.now() - lastCueAt < ONE_PRESS_MS) return
    playCue(control.dataset.cue ?? 'tap')
  }
  document.addEventListener('click', handleClick)
  return () => document.removeEventListener('click', handleClick)
}

export function toggleSound() {
  wantsSound = !isAudible()
  if (wantsSound) unlockSound().then(() => playCue('toggle'))
  try {
    localStorage.setItem(STORAGE_KEY, String(wantsSound))
  } catch (error) {
    if (import.meta.env.DEV) console.warn('[sound] Could not save the choice', error)
  }
  notify()
}

/** Glass sounds at night, wooden ones on paper. */
const currentTheme = () =>
  document.documentElement.classList.contains('dark') ? engine.themes.dark : engine.themes.light

/**
 * Plays a cue, or nothing while sound is off or not allowed yet.
 *
 * @param {'land' | 'installed' | 'burst' | 'fly' | 'pickUp' | 'slot' | 'drop' | 'photo' | 'like' |
 *   'unlike' | 'delete' | 'open' | 'close' | 'select' | 'success' | 'tap' | 'toggle' | 'error' | 'boing' |
 *   'heartbeat'} name
 * @param {{ pitch?: number }} [options] in semitones
 */
export function playCue(name, { pitch = 0 } = {}) {
  if (!isAudible()) return
  lastCueAt = performance.now()
  engine.play(engine.cues[name], { pitch, theme: currentTheme() })
}

/**
 * Plays one part of a card shuffle, stretched to how long it takes. A new part cuts the last one
 * short, because pressing Shuffle again skips ahead.
 *
 * @param {keyof typeof shuffleSounds} name
 * @param {number} seconds
 */
export function playShuffle(name, seconds) {
  if (!isAudible()) return
  lastCueAt = performance.now()
  shuffleHandle?.stop()
  const cue = engine.defineCue({ layers: shuffleSounds[name](engine.kit, seconds) })
  shuffleHandle = engine.play(cue, { theme: currentTheme() })
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Whether the visitor can hear sounds right now. */
export function useIsSoundOn() {
  return useSyncExternalStore(subscribe, isAudible, () => false)
}
