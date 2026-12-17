import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Projects from './components/Projects'

export default function App() {
  return (
    <div className="page">
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <main>
        <Hero />
        <Projects />
        <About />
      </main>
      <Contact />
    </div>
  )
}
