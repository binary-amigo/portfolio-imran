import type { Visual } from '../content'

const Agent = () => (
  <div className="v-agent">
    <p>Why is checkout slow?</p>
    <ul>
      <li>Read the traces</li>
      <li>Checked the metrics</li>
      <li>Searched the logs</li>
    </ul>
    <p className="answer">A missing database index.</p>
  </div>
)

const Alert = () => (
  <div className="v-alert">
    <svg viewBox="0 0 240 90" aria-hidden="true">
      <line x1="0" y1="34" x2="240" y2="34" className="limit" />
      <path d="M0 70 L30 64 L60 72 L90 60 L120 66 L150 52 L176 34 L200 10 L222 18 L240 6" />
    </svg>
    <ul><li>Slack</li><li>Teams</li><li>PagerDuty</li></ul>
  </div>
)

const Checks = () => (
  <div className="v-checks">
    {Array.from({ length: 40 }, (_, i) => <i key={i} className={i === 26 || i === 27 ? 'down' : ''} />)}
  </div>
)

const Browser = () => (
  <div className="v-browser">
    <div><i /><i /><i /></div>
    <svg viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 80 L0 52 C30 44 40 20 70 26 S110 60 140 46 S190 8 240 18 L240 80 Z" />
    </svg>
  </div>
)

const Mobile = () => (
  <div className="v-mobile">
    <i className="phone" />
    <span />
    <b>Kafka</b>
    <span />
    <i className="db"><u /><u /><u /></i>
  </div>
)

const spans = [
  ['Browser request', 0, 100], ['Java service', 6, 88], ['.NET service', 16, 34], ['SQL query', 52, 38],
] as const

const Trace = () => (
  <div className="v-trace">
    {spans.map(([name, left, width]) => (
      <div key={name}>
        <span>{name}</span>
        <div><i style={{ left: `${left}%`, width: `${width}%` }} /></div>
      </div>
    ))}
  </div>
)

const map: Record<Visual, () => React.JSX.Element> = {
  agent: Agent, alert: Alert, checks: Checks, browser: Browser, mobile: Mobile, trace: Trace,
}

/** Small illustration of what each product does. Decorative: the text beside it says the same. */
export default function Illustration({ kind }: { kind: Visual }) {
  const Art = map[kind]
  return <div className="art" aria-hidden="true"><Art /></div>
}
