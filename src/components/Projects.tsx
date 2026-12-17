import { projects } from '../content'
import Illustration from './Visuals'

export default function Projects() {
  return (
    <section id="projects">
      <h2>Things I've built</h2>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.name} className={`tile project ${p.size}`}>
            <Illustration kind={p.visual} />
            <div className="copy">
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="stack">{p.stack}</p>
              {p.code && (
                <a className="btn" href={p.code} target="_blank" rel="noopener" aria-label={`See the code for ${p.name}`}>
                  See the code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
