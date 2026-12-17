import { links } from '../content'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Side projects</h2>
      <div className="projects">
        <article className="project amber">
          <div>
            <h3>AcePrep</h3>
            <p>
              An AI mock interview platform for job seekers. Google Gemini runs role-based interviews
              with follow-up questions, alongside a question bank and learning resources.
            </p>
            <p className="stack">React, Node/Express, MongoDB, Tailwind, Gemini</p>
            <a className="btn" href={links.aceprep} target="_blank" rel="noopener">See the code</a>
          </div>
          <div className="chat" role="img" aria-label="Example interview: a question, an answer and a follow-up">
            <p>How would you speed up a slow API endpoint?</p>
            <p className="me">I'd add a cache in front of the database.</p>
            <p>When would that cache give a user the wrong answer?</p>
          </div>
        </article>

        <article className="project violet">
          <div>
            <h3>Email Verifier</h3>
            <p>
              Checks whether an email address exists without sending any mail. It returns one of six
              delivery statuses through a web UI, a REST API or bulk CSV.
            </p>
            <p className="stack">Next.js, TypeScript, Bash, Docker</p>
          </div>
          <pre className="smtp" aria-label="Example SMTP handshake">
            <span>MX     example.com</span>
            <b>       mail.example.com</b>
            <span>RCPT TO:&lt;someone@example.com&gt;</span>
            <b>250    OK</b>
            <span>QUIT</span>
            <em>The address exists. Nothing was sent.</em>
          </pre>
        </article>
      </div>
    </section>
  )
}
