import { AnimatePresence } from 'framer-motion'
import AstronautCompanion from './components/astronaut/AstronautCompanion'
import CustomCursor from './components/cursor/CustomCursor'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PaperDesk from './components/layout/PaperDesk'
import LoadingScreen from './components/loader/LoadingScreen'
import ShootingStars from './components/ui/ShootingStars'
import { useIntro } from './intro/useIntro'
import { cn } from './lib/cn'
import Experience from './sections/Experience'
import Gallery from './sections/Gallery'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'

export default function App() {
  const { hasEntered } = useIntro()

  return (
    <div className="relative w-full overflow-x-clip">
      <ShootingStars />
      {/* The loading screen has its own plane. */}
      <PaperDesk hasPlanes={hasEntered} />

      {/* The site renders immediately (so its images/fonts load and paint) but stays
          invisible and non-interactive until the visitor continues past the loader. */}
      <div
        inert={!hasEntered}
        className={cn(
          'relative z-10 transition-opacity duration-700 ease-out motion-reduce:transition-none',
          hasEntered ? 'opacity-100 delay-300' : 'opacity-0',
        )}
      >
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Projects />
          <Experience />
          <Gallery />
        </main>
        <Footer />
      </div>

      {/* The astronaut on touch devices; with a mouse it is the cursor below. */}
      <AstronautCompanion />

      <AnimatePresence>{!hasEntered && <LoadingScreen key="loading-screen" />}</AnimatePresence>

      {/* Above everything, including the loader and the gallery preview. */}
      <CustomCursor />
    </div>
  )
}
