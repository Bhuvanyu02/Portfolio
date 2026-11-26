import { useTheme } from './hooks/useTheme'
import NavBar from './components/ui/NavBar'
import ScrollToTop from './components/ui/ScrollToTop'
import Footer from './components/ui/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className={`min-h-screen bg-surface-900 text-white ${isDark ? 'dark' : 'light'}`}>
      <NavBar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
