import { links } from '../content'

export default function Projects() {
  return (
    <section id="projects">
      <h2>What I build after work</h2>
      <div className="grid">
        <article className="tile white project aceprep">
          <div className="chat" role="img" aria-label="Example interview: a question, an answer and a follow-up">
            <p>How would you speed up a slow API endpoint?</p>
            <p className="me">I'd add a cache in front of the database.</p>
            <p>When would that cache give a user the wrong answer?</p>
          </div>
          <div className="copy">
            <h3>AcePrep</h3>
            <p>
              An AI mock interview platform. Google Gemini runs role-based interviews with follow-up
              questions, alongside a question bank and learning resources.
            </p>
            <p className="stack">React, Node/Express, MongoDB, Tailwind, Gemini</p>
            <a className="btn" href={links.aceprep} target="_blank" rel="noopener">See the code</a>
          </div>
        </article>

        <article className="tile brand project">
          <div className="verify" role="img" aria-label="Example check: the mail server is found, the mailbox exists, nothing is sent">
            <p>someone@example.com</p>
            <ul>
              <li>Mail server found</li>
              <li>Mailbox exists</li>
              <li>No mail sent</li>
            </ul>
          </div>
          <div className="copy">
            <h3>Email Verifier</h3>
            <p>
              Checks whether an address exists without sending mail, using an MX lookup and a live SMTP
              handshake. Works through a web UI, REST API or bulk CSV.
            </p>
            <p className="stack">Next.js, TypeScript, Bash, Docker</p>
          </div>
        </article>
      </div>
    </section>
  )
}
