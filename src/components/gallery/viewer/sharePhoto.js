const photoUrl = (image) => new URL(image.src, window.location.href).href

/** Copies the photo's link. @returns {Promise<string>} what to tell the visitor */
export async function copyPhotoLink(image) {
  if (!navigator.clipboard?.writeText) return 'Copying isn’t available in this browser'
  try {
    await navigator.clipboard.writeText(photoUrl(image))
    return 'Link copied'
  } catch (error) {
    console.warn('[gallery] Could not copy the photo link', error)
    return 'Couldn’t copy the link'
  }
}

/**
 * Opens the device's share sheet, or copies the link where there is none.
 * @returns {Promise<string>} what to tell the visitor; empty if they closed the sheet
 */
export async function sharePhoto(image) {
  if (!navigator.share) return copyPhotoLink(image)
  try {
    await navigator.share({ title: 'Snapshot', text: image.alt, url: photoUrl(image) })
    return 'Photo shared'
  } catch (error) {
    if (error?.name === 'AbortError') return ''
    console.warn('[gallery] Could not share the photo', error)
    return 'Couldn’t share this photo'
  }
}
