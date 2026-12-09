import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import ShootingStars from './components/ui/ShootingStars'
import Experience from './sections/Experience'
import Gallery from './sections/Gallery'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'

export default function App() {
  return (
    <div className="relative w-full overflow-x-clip">
      <ShootingStars />
      <div className="relative z-10">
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
    </div>
  )
}
