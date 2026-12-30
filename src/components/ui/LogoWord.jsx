import LogoTile from './LogoTile'

/** One word, with its logos in front. @param {{ word: string, logos: string[] }} props */
export default function LogoWord({ word, logos }) {
  if (logos.length === 0) return word
  return (
    <span className="whitespace-nowrap">
      {/* Neighbours overlap a little, like a pile of stickers. Centred on the letters: sat on the
          baseline, each would follow whatever artwork it contains. */}
      <span className="relative -top-[0.08em] mr-[0.3em] ml-[0.1em] inline-flex -space-x-[0.14em] align-middle text-[0.9em]">
        {logos.map((id, index) => (
          <LogoTile key={id} id={id} order={index + id.length} />
        ))}
      </span>
      {word}
    </span>
  )
}
