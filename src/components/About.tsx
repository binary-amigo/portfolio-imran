import { history, skills } from '../content'

export default function About() {
  return (
    <section id="about">
      <h2>A bit about me</h2>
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
        <div className="tile job">
          <h3>My day job</h3>
          <p>
            I'm a founding engineer at an observability startup. I work across Go services, React
            dashboards and data pipelines, and on an AI assistant that helps engineers find out why
            something broke.
          </p>
        </div>
      </div>
    </section>
  )
}
