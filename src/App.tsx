import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import PalettePicker from './components/PalettePicker'
import Projects from './components/Projects'
import Work from './components/Work'

export default function App() {
  return (
    <div className="page">
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <main>
        <Hero />
        <Work />
        <Projects />
        <About />
      </main>
      <Contact />
      {import.meta.env.MODE === 'single' && <PalettePicker />}
    </div>
  )
}
