import { history, skills } from '../content'

export default function About() {
  return (
    <section id="skills" className="section about">
      <div>
        <h2>Skills</h2>
        <dl className="rows">
          {skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>Experience</h2>
        <ul className="rows">
          {history.map((h) => (
            <li key={h.what}>
              <span className="when">{h.when}</span>
              <div>
                <h3>{h.what}</h3>
                <p>{h.where}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
