/**
 * Splits text with logos into words. A part's logos stay with its first word, so they never end up
 * on different lines.
 *
 * @param {string | import('../data/logos').TextPart[]} text
 * @returns {{ word: string, logos: string[] }[]}
 */
export function splitWords(text) {
  const parts = Array.isArray(text) ? text : [text]
  return parts.flatMap((part) => {
    const { text: words, logos } = typeof part === 'string' ? { text: part, logos: [] } : part
    return words.split(' ').map((word, index) => ({ word, logos: index === 0 ? logos : [] }))
  })
}
