import { work } from '../content'

export default function Work() {
  return (
    <section id="work" className="section">
      <h2>What I build at CodeXray.io</h2>
      <p className="lead">
        I work across the Go backend, React dashboards and the ClickHouse and Kafka data layer of a
        full observability platform at Codifinary Technologies.
      </p>
      <ul className="products">
        {work.map((item) => (
          <li key={item.name} className="product">
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <ol className="path" aria-label="How data flows">
              {item.path.map((node) => (
                <li key={node}>{node}</li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </section>
  )
}
