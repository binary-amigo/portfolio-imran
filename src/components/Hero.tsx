import { links } from '../content'
import { useIncident } from '../useIncident'
import Heatmap from './Heatmap'

export default function Hero() {
  const { steps, running, onFire, heat, start } = useIncident()

  return (
    <header className={onFire ? 'hero on-fire' : 'hero'}>
      <nav className="nav" aria-label="Main">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="stage">
        <Heatmap heat={heat} />
        <div className="log" role="log" aria-live="polite">
          {steps.map((s) => (
            <p key={s.text} className={`entry ${s.who.toLowerCase()}`}>
              <strong>{s.who}</strong> {s.text}
            </p>
          ))}
        </div>
      </div>

      <div className="intro">
        <h1>Imran Khan</h1>
        <div className="pitch">
          <p>
            Founding engineer at an observability startup in Bengaluru. I build telemetry pipelines,
            monitoring products and AI agents that help engineers investigate incidents.
          </p>
          <div className="actions">
            <button className="btn hot" onClick={start} disabled={running}>
              {running ? 'Investigating' : steps.length ? 'Break it again' : 'Break production'}
            </button>
            <a className="btn" href={links.resume} target="_blank" rel="noopener">Resume</a>
            <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
          </div>
          <p className="hint">The chart is simulated. Go ahead, press it.</p>
        </div>
      </div>
    </header>
  )
}
