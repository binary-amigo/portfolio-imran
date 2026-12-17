export const links = {
  github: 'https://github.com/binary-amigo',
  email: 'imrankh8602@gmail.com',
  resume:
    'https://drive.google.com/file/d/14-F1AbZ6qMOLkk71AReigS6zPDEDKRhY/view?usp=sharing',
}

export type Visual = 'tutor' | 'ladder' | 'chat' | 'verify' | 'notes'

/** `code` is only set for public repos, so visitors never hit a 404. */
export const projects: {
  name: string
  text: string
  stack: string
  visual: Visual
  size: string
  code?: string
}[] = [
  {
    name: 'Socratic Tutor',
    text: "Teaches you any topic by asking one question at a time, with Claude as the tutor. Your level only goes up when you can recall the answer. Built on Jane Street's open-source tutoring skill.",
    stack: 'React, Node, Postgres, Claude',
    visual: 'tutor',
    size: 'white big',
    code: 'https://github.com/binary-amigo/socratic-tutor',
  },
  {
    name: 'Word Ladder',
    text: 'A word game. Change one letter at a time until you reach the target, in as few moves as you can. There is a new daily puzzle for everyone.',
    stack: 'React, TypeScript, Tailwind',
    visual: 'ladder',
    size: 'brand mid',
  },
  {
    name: 'Sticky Notes',
    text: 'Desktop notes for Ubuntu that float above your windows, or sit quietly behind them.',
    stack: 'Python, GTK, Flatpak',
    visual: 'notes',
    size: 'small',
    code: 'https://github.com/binary-amigo/sticky-notes',
  },
  {
    name: 'AcePrep',
    text: 'Mock interviews with an AI that asks follow-up questions, plus a question bank.',
    stack: 'React, Node, MongoDB, Gemini',
    visual: 'chat',
    size: 'small',
    code: 'https://github.com/binary-amigo/Aceprep',
  },
  {
    name: 'Email Verifier',
    text: 'Checks whether an email address really exists, without sending it anything.',
    stack: 'Next.js, TypeScript, Docker',
    visual: 'verify',
    size: 'small',
  },
]

export const skills = [
  ['Languages', 'Go, TypeScript, JavaScript, Java, SQL'],
  ['Frontend', 'React, Vue, TanStack Query, Tailwind'],
  ['Backend and data', 'Node/Express, ClickHouse, PostgreSQL, MongoDB, Redis, Kafka'],
  ['Observability', 'OpenTelemetry, Prometheus, PromQL'],
  ['Infrastructure', 'Docker, Kubernetes, GitHub Actions'],
  ['AI', 'LLM integration, MCP servers, AI coding agents'],
]

export const history = [
  {
    when: 'Jun 2025 to now',
    what: 'Software Development Engineer',
    where: 'Codifinary Technologies, Bengaluru',
  },
  {
    when: 'Feb to May 2025',
    what: 'Software Development Intern',
    where: 'Codifinary Technologies, remote',
  },
  {
    when: 'B.Tech, CGPA 8.45',
    what: 'Computer Science and Engineering',
    where: 'Lakshmi Narain College of Technology Excellence, Bhopal',
  },
]
