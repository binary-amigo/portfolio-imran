import { projects } from '../content'
import { tech } from '../tech'
import Illustration from './Visuals'

export default function Projects() {
  return (
    <section id="projects">
      <h2>Things I've built</h2>
      <div className="grid">
        {projects.map((p) => {
          const href = p.live ?? p.code
          return (
            <article key={p.name} className={`tile project ${p.size} t-${p.visual}${href ? ' linked' : ''}`}>
              <Illustration kind={p.visual} />
              <div className="copy">
                <h3>
                  {href ? (
                    // Its ::after covers the whole card, so the card is one big link.
                    <a className="card-link" href={href} target="_blank" rel="noopener">{p.name}</a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p>{p.text}</p>
                <ul className="stack" aria-label="Built with">
                  {p.stack.map((t) => (
                    <li key={t} data-name={tech[t].title}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tech[t].path} /></svg>
                      <span className="sr-only">{tech[t].title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
