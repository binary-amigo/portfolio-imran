import { work } from '../content'
import Illustration from './Visuals'

export default function Work() {
  return (
    <section id="work">
      <h2>What I build at work</h2>
      <div className="grid">
        {work.map((item) => (
          <article key={item.name} className={item.wide ? 'tile product wide' : 'tile product'}>
            <Illustration kind={item.visual} />
            <div className="copy">
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              <p className="stack">{item.stack}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
