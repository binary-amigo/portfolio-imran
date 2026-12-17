import { links } from '../content'

export default function Contact() {
  return (
    <footer id="contact">
      <div className="tile brand contact">
        <div>
          <h2>Let's talk</h2>
          <p>I'm open to roles at AI, devtools and infrastructure startups, in India or remote. Write to me at {links.email}.</p>
        </div>
        <div className="actions">
          <a className="btn solid" href={`mailto:${links.email}`}>Email me</a>
          <a className="btn" href={links.resume} target="_blank" rel="noopener">Resume</a>
          <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
      <small>© 2026 Imran Khan</small>
    </footer>
  )
}
