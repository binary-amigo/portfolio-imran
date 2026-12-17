import type { Visual } from '../content'

const levels = [['Recursion', 4], ['Big O', 3], ['Hash maps', 1]] as const

const Tutor = () => (
  <div className="art v-tutor">
    <p>What has to be true for a recursive function to stop?</p>
    <ul>
      {levels.map(([name, level]) => (
        <li key={name}>
          {name}
          <div>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}</div>
        </li>
      ))}
    </ul>
  </div>
)

/** Each word with the index of the letter that just changed. */
const rungs = [['CAT', -1], ['COT', 1], ['DOT', 0], ['DOG', 2]] as const

const Ladder = () => (
  <div className="art v-ladder">
    {rungs.map(([word, changed]) => (
      <div key={word}>
        {[...word].map((letter, i) => <b key={i} className={i === changed ? 'new' : ''}>{letter}</b>)}
      </div>
    ))}
  </div>
)

const Notes = () => (
  <div className="art v-notes">
    <p>Behind your windows</p>
    <div />
    <p>On top of everything</p>
  </div>
)

const Chat = () => (
  <div className="art v-chat">
    <p>How would you speed up a slow API?</p>
    <p className="me">Add a cache.</p>
    <p>When would that cache be wrong?</p>
  </div>
)

const Verify = () => (
  <div className="art v-verify">
    <p>someone@example.com</p>
    <ul><li>Mail server found</li><li>Mailbox exists</li><li>No mail sent</li></ul>
  </div>
)

const map: Record<Visual, () => React.JSX.Element> = {
  tutor: Tutor, ladder: Ladder, notes: Notes, chat: Chat, verify: Verify,
}

/** Small sample of each project. Decorative: the text below says the same. */
export default function Illustration({ kind }: { kind: Visual }) {
  const Art = map[kind]
  return <div aria-hidden="true" style={{ display: 'contents' }}><Art /></div>
}
