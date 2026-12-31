import { useCallback, useState } from 'react'
import AstronautCompanion from './components/astronaut/AstronautCompanion'
import CustomCursor from './components/cursor/CustomCursor'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PaperDesk from './components/layout/PaperDesk'
import LoadingScreen from './components/loader/LoadingScreen'
import ShootingStars from './components/ui/ShootingStars'
import { useOpenAtSection } from './hooks/useOpenAtSection'
import { useIntro } from './intro/useIntro'
import { cn } from './lib/cn'
import About from './sections/About'
import Experience from './sections/Experience'
import Gallery from './sections/Gallery'
import Hero from './sections/Hero'
import Projects from './sections/Projects'

export default function App() {
  const { hasEntered } = useIntro()
  useOpenAtSection(hasEntered)
  // The loader flies through its last scene while the site is already appearing behind it.
  const [hasLoader, setHasLoader] = useState(!hasEntered)
  const removeLoader = useCallback(() => setHasLoader(false), [])

  return (
    <div className="relative w-full overflow-clip">
      <ShootingStars />
      {/* The planes would show through the loading screen's last scene. */}
      <PaperDesk hasPlanes={hasEntered} />

      {/* The site renders immediately (so its images/fonts load and paint) but stays
          invisible and non-interactive until the loader opens onto it. The loader's own backdrop does the
          fading: fading this whole page costs far more. */}
      <div
        inert={!hasEntered}
        className={cn('relative z-10', !hasEntered && 'opacity-0')}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Gallery />
        </main>
        <Footer />
      </div>

      {/* The astronaut on touch devices; with a mouse it is the cursor below. */}
      <AstronautCompanion />

      {hasLoader && <LoadingScreen onDone={removeLoader} />}

      {/* Above everything, including the loader and the gallery preview. */}
      <CustomCursor />
    </div>
  )
}
