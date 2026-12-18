import { experience, skills } from '../content'

export default function About() {
  return (
    <section id="about">
      <h2>A bit about me</h2>
      <div className="grid">
        <div className="tile brand work">
          <p className="eyebrow">Experience</p>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.role} className={job.now ? 'now' : undefined}>
                <p className="when">
                  {job.when}
                  {job.now && <span className="badge">Now</span>}
                </p>
                <h3>{job.role}</h3>
                <p className="org">{job.org}, {job.place}</p>
                {job.text && <p className="blurb">{job.text}</p>}
              </li>
            ))}
          </ol>
        </div>

        <div className="tile toolbox">
          <p className="eyebrow">Toolbox</p>
          {skills.map(([group, list]) => (
            <div key={group} className="row">
              <h3>{group}</h3>
              <ul>
                {list.split(', ').map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
