import type { Visual } from '../content'
import { useLoop } from '../useLoop'

const on = (yes: boolean, name = 'shown') => (yes ? name : undefined)

const levels = [['Recursion', 4], ['Big O', 3], ['Hash maps', 1]] as const

/** One exchange per loop; `topic` is the row in `levels` that goes up. */
const lessons = [
  { q: 'What has to be true for a recursive function to stop?', a: 'It needs a base case.', topic: 0 },
  { q: 'Why does binary search take O(log n) steps?', a: 'Each guess halves what is left.', topic: 1 },
  { q: 'What happens when two keys land in the same slot?', a: 'A collision. They share a bucket.', topic: 2 },
]

/**
 * The Socratic Tutor site's backdrop: rings of five arcs, the green ones being
 * levels earned. Outer rings have more green and paler greens, like the site.
 */
const rings = [
  { r: 98, green: 3, tone: '#9ccbb6' },
  { r: 80, green: 2, tone: '#4a9e7c' },
  { r: 62, green: 1, tone: '#0a7f52' },
]

const Rings = () => (
  <svg className="rings" viewBox="0 0 200 200" fill="none" strokeLinecap="round">
    {rings.map(({ r, green, tone }) => (
      <g key={r}>
        {[0, 1, 2, 3, 4].map((n) => (
          <circle
            key={n}
            cx="100" cy="100" r={r} pathLength="100" strokeDasharray="16 84" strokeDashoffset={-20 * n}
            stroke={n < green ? tone : '#dfe4e0'}
          />
        ))}
      </g>
    ))}
  </svg>
)

/** The tutor asks, you answer, then that topic levels up. A new topic each loop. */
const Tutor = () => {
  const [ref, step, round] = useLoop<HTMLDivElement>(8, 1000)
  const { q, a, topic } = lessons[round % lessons.length]
  return (
    <div ref={ref} className="art v-tutor">
      <Rings />
      <p className={`q ${on(step >= 1) ?? ''}`}>{q}</p>
      <p className={`me ${on(step >= 2) ?? ''}`}>{a}</p>
      <ul>
        {levels.map(([name, level], row) => (
          <li key={name}>
            {name}
            <div>
              {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} className={n <= level ? 'on' : row === topic && n === level + 1 ? on(step >= 3, 'on up') : ''} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Ladders that really work: each word changes one letter of the one before. */
const ladders = [
  ['CAT', 'COT', 'DOT', 'DOG'],
  ['COLD', 'CORD', 'WORD', 'WARD', 'WARM'],
  ['MILK', 'SILK', 'SILT', 'SALT'],
]

/** One rung at a time, the changed letter flips in. A different ladder each loop. */
const Ladder = () => {
  const [ref, step, round] = useLoop<HTMLDivElement>(10, 800)
  const words = ladders[round % ladders.length]
  return (
    <div ref={ref} className={`art v-ladder ${on(step > words.length, 'solved') ?? ''}`}>
      {words.map((word, row) => {
        const changed = row ? [...word].findIndex((c, i) => c !== words[row - 1][i]) : -1
        return (
          <div key={row} className={on(step > row)}>
            {[...word].map((letter, i) => <b key={i} className={i === changed ? 'new' : ''}>{letter}</b>)}
          </div>
        )
      })}
    </div>
  )
}

/** A window drifts between the two notes: one stays behind it, one above. */
const Notes = () => (
  <div className="art v-notes">
    <p>Behind your windows</p>
    <div />
    <p>On top of everything</p>
  </div>
)

/** Interviewer question, your answer, the follow-up. One interview per loop. */
const interviews = [
  ['How would you speed up a slow API?', 'Add a cache.', 'When would that cache be wrong?'],
  ['Tell me about a bug you fixed.', 'A race in our checkout flow.', 'How did you track it down?'],
  ['Design a URL shortener.', 'Hash the URL, store it in Redis.', 'What if two URLs collide?'],
]

/** When each line appears. Replies get a typing indicator the step before. */
const at = [1, 3, 5]

/** Messages arrive one by one, each after a typing indicator. A new interview each loop. */
const Chat = () => {
  const [ref, step, round] = useLoop<HTMLDivElement>(10, 800)
  const lines = interviews[round % interviews.length]
  return (
    <div ref={ref} className="art v-chat">
      {lines.map((text, i) => {
        const typing = i > 0 && step === at[i] - 1
        return (
          <p key={i} className={[i === 1 && 'me', on(step >= at[i] || typing), typing && 'typing'].filter(Boolean).join(' ')}>
            {typing ? <span className="dots"><i /><i /><i /></span> : text}
          </p>
        )
      })}
    </div>
  )
}

const checks = ['Mail server found', 'Mailbox exists', 'No mail sent']

/** The address types itself in, the checks tick off, then the verdict. */
const Verify = () => {
  const [ref, step] = useLoop<HTMLDivElement>(9, 700)
  return (
    <div ref={ref} className="art v-verify">
      <p>
        <span className={on(step >= 1, 'typed')}>someone@example.com</span>
        <b className={on(step >= 5)}>yes</b>
      </p>
      <ul>
        {checks.map((c, i) => <li key={c} className={on(step >= i + 2)}>{c}</li>)}
      </ul>
    </div>
  )
}

const map: Record<Visual, () => React.JSX.Element> = {
  tutor: Tutor, ladder: Ladder, notes: Notes, chat: Chat, verify: Verify,
}

/** Small animated sample of each project. Decorative: the text below says the same. */
export default function Illustration({ kind }: { kind: Visual }) {
  const Art = map[kind]
  return <div aria-hidden="true" style={{ display: 'contents' }}><Art /></div>
}
