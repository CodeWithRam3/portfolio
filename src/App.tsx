import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Background from './components/Background'
import CustomCursor from './components/CustomCursor'
import SplashScreen from './components/SplashScreen'
import ParallaxSection from './components/ParallaxSection'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--color-text)' }}>
      <SplashScreen />
      <CustomCursor />
      <div className="grain" />
      <Background theme={theme} />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0 opacity-[0.4]" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="relative z-10">
          <Hero />
          <ParallaxSection speed={0.1}><About /></ParallaxSection>
          <ParallaxSection speed={0.08}><Skills /></ParallaxSection>
          <ParallaxSection speed={0.12}><Projects /></ParallaxSection>
          <ParallaxSection speed={0.1}><Timeline /></ParallaxSection>
          <ParallaxSection speed={0.08}><Contact /></ParallaxSection>
      </main>
      <Footer />
    </div>
  )
}

export default App
