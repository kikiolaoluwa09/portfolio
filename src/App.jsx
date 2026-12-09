import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'

export default function App() {
  return (
    <div className="w-full overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </div>
  )
}
