// Helpers behind the intro loader: byte-tracked image downloads, font loading,
// and page/paint readiness. Everything resolves (never rejects) so one broken
// resource can't trap visitors on the loader.

// Weight for an image whose size isn't known yet (no response headers so far).
const FALLBACK_IMAGE_BYTES = 300_000

// Keep in sync with the font families in src/index.css (@theme) and index.html.
const FONT_FACES = ['400 1em Commissioner', '700 1em DynaPuff', '400 1em "Gochi Hand"']

/**
 * One download per URL for the whole page lifetime (StrictMode double effects and
 * remounts reuse it). Each entry: { loaded, total, done, promise, listeners }.
 */
const imageEntries = new Map()

async function downloadWithProgress(url, onBytes) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Failed to load ${url} (${response.status})`)

  const total = Number(response.headers.get('content-length')) || 0
  if (!response.body) {
    await response.blob()
    return
  }

  const reader = response.body.getReader()
  let loaded = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    loaded += value.byteLength
    onBytes(loaded, total)
  }
}

/** Decodes from the HTTP cache the download just filled, so the <img> paints instantly. */
function decodeImage(url) {
  const image = new Image()
  image.src = url
  return image.decode()
}

function getImageEntry(url) {
  const existing = imageEntries.get(url)
  if (existing) return existing

  const entry = { loaded: 0, total: 0, done: false, listeners: new Set() }
  const notify = () => entry.listeners.forEach((listener) => listener())

  entry.promise = downloadWithProgress(url, (loaded, total) => {
    entry.loaded = loaded
    entry.total = total
    notify()
  })
    .then(() => decodeImage(url))
    .catch((error) => {
      if (import.meta.env.DEV) console.warn('[preload]', error)
    })
    .finally(() => {
      entry.done = true
      notify()
    })

  imageEntries.set(url, entry)
  return entry
}

/** Unique, resolved URLs of every <img> inside `root`, including lazy ones. */
export function collectImageUrls(root) {
  if (!root) return []
  const urls = [...root.querySelectorAll('img')].map((img) => img.currentSrc || img.src)
  return [...new Set(urls.filter(Boolean))]
}

/**
 * Downloads and decodes `urls`, reporting combined progress (0..1) weighted by
 * bytes, so a single large photo moves the bar proportionally.
 * Returns { done: Promise<void>, stop: () => void }.
 */
export function preloadImages(urls, onProgress) {
  if (!urls.length) {
    onProgress(1)
    return { done: Promise.resolve(), stop: () => {} }
  }

  const entries = urls.map(getImageEntry)

  const report = () => {
    let loaded = 0
    let total = 0
    for (const entry of entries) {
      const weight = entry.total || FALLBACK_IMAGE_BYTES
      total += weight
      loaded += entry.done ? weight : Math.min(entry.loaded, weight)
    }
    onProgress(loaded / total)
  }

  entries.forEach((entry) => entry.listeners.add(report))
  report()

  return {
    done: Promise.all(entries.map((entry) => entry.promise)).then(() => {}),
    stop: () => entries.forEach((entry) => entry.listeners.delete(report)),
  }
}

/** Resolves once the site's web fonts are loaded (or failed). */
export function loadFonts() {
  if (!document.fonts) return Promise.resolve()
  return Promise.allSettled(FONT_FACES.map((face) => document.fonts.load(face)))
    .then(() => document.fonts.ready)
    .then(() => {})
}

/** Resolves on the window `load` event (immediately if it already fired). */
export function waitForWindowLoad() {
  if (document.readyState === 'complete') return Promise.resolve()
  return new Promise((resolve) => window.addEventListener('load', () => resolve(), { once: true }))
}

/** Resolves after the browser has painted the current frame. */
export function nextPaint() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
