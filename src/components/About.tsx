import { history, skills } from '../content'

export default function About() {
  return (
    <section id="skills">
      <h2>Skills and experience</h2>
      <div className="grid">
        <dl className="tile skills">
          {skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
        <ol className="tile history">
          {history.map((h) => (
            <li key={h.what}>
              <span>{h.when}</span>
              <h3>{h.what}</h3>
              <p>{h.where}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
