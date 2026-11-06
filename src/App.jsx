import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'
import ResumeFab from './components/ResumeFab'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved !== null ? JSON.parse(saved) : true
  })

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-clip transition-colors duration-300 ${
      darkMode 
        ? 'bg-[#18181B] text-white' 
        : 'bg-white text-gray-900'
    }`}
    style={!darkMode ? {
      backgroundImage: `radial-gradient(circle, #d1d5db 1px, transparent 1px)`,
      backgroundSize: '20px 20px',
      backgroundPosition: '0 0'
    } : undefined}
    >
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero darkMode={darkMode} />
        <Services darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Experience darkMode={darkMode} />
      </main>
      <Footer darkMode={darkMode} />
      <ResumeFab darkMode={darkMode} />
    </div>
  )
}

export default App
