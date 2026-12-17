import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Work from './components/Work'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  )
}
