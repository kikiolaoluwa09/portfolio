import { useEffect, useState } from 'react'

/**
 * Returns the id of the last section whose top has crossed `threshold`
 * (a fraction of viewport height). Falls back to the first id.
 * Pass a stable (module-level) array of ids.
 */
export function useActiveSection(ids, threshold = 0.3) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * threshold
      const current = ids.findLast((id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= line
      })
      setActiveId(current ?? ids[0])
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, threshold])

  return activeId
}
