import { links } from '../content'

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Let's talk</h2>
      <p>Open to roles at AI, devtools and infrastructure startups, in India or remote.</p>
      <div className="actions">
        <a className="btn hot" href={links.resume} target="_blank" rel="noopener">View resume</a>
        <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
      </div>
      <small>© 2026 Imran Khan</small>
    </footer>
  )
}
