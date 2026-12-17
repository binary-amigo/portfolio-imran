import { useEffect, useState } from 'react'
import { links } from '../content'
import { useIncident } from '../useIncident'
import Heatmap from './Heatmap'

const clock = () =>
  new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())

function LocalTime() {
  const [time, setTime] = useState(clock)
  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 5000)
    return () => clearInterval(id)
  }, [])
  return <>{time}</>
}

export default function Hero() {
  const { steps, running, onFire, heat, start } = useIncident()

  return (
    <div className={onFire ? 'grid hero on-fire' : 'grid hero'}>
      <div className="tile brand intro">
        <p className="pitch">
          Hi, I'm a software engineer in Bengaluru. I like building AI tools that are actually
          useful, small apps I want to use myself, and the odd word game.
        </p>
        <div>
          <h1>Imran Khan</h1>
          <div className="actions">
            <a className="btn solid" href={links.resume} target="_blank" rel="noopener">Resume</a>
            <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      </div>

      <section className="tile brand live" aria-label="Simulated incident">
        <Heatmap heat={heat} />
        <div className="log" role="log" aria-live="polite">
          {steps.map((s) => (
            <p key={s.text} className={`entry ${s.who.toLowerCase()}`}>
              <strong>{s.who}</strong> {s.text}
            </p>
          ))}
        </div>
        <div className="live-bar">
          <p>{running ? 'An AI agent is on it.' : 'Simulated request latency. All quiet.'}</p>
          <button className="btn solid" onClick={start} disabled={running}>
            {running ? 'Investigating' : steps.length ? 'Break it again' : 'Break production'}
          </button>
        </div>
      </section>

      <a className="tile third fact" href="#projects">
        <span>Latest project</span>
        <strong>Socratic Tutor</strong>
      </a>
      <div className="tile third fact">
        <span>My time in Bengaluru</span>
        <strong><LocalTime /></strong>
      </div>
      <a className="tile third fact white" href="#contact">
        <span>Open to roles</span>
        <strong>India or remote</strong>
      </a>
    </div>
  )
}
