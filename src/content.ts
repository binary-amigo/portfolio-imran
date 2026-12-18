import type { Tech } from './tech'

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
  stack: Tech[]
  visual: Visual
  size: string
  code?: string
  /** Live site. Clicking the card opens this, or the code if there is none. */
  live?: string
}[] = [
  {
    name: 'Socratic Tutor',
    text: 'Learn any topic, one question at a time.',
    stack: ['react', 'node', 'postgres', 'claude'],
    visual: 'tutor',
    size: 'big',
    code: 'https://github.com/binary-amigo/socratic-tutor',
    live: 'https://socratic-tutor-tau.vercel.app/',
  },
  {
    name: 'Word Ladder',
    text: 'Reach the target word, letter by letter.',
    stack: ['react', 'typescript', 'tailwind'],
    visual: 'ladder',
    size: 'mid',
    live: 'https://word-ladder-pi.vercel.app/',
  },
  {
    name: 'Sticky Notes',
    text: 'Notes that float above your windows.',
    stack: ['python', 'gtk', 'flatpak'],
    visual: 'notes',
    size: 'small',
    code: 'https://github.com/binary-amigo/sticky-notes',
  },
  {
    name: 'AcePrep',
    text: 'AI mock interviews with real follow-ups.',
    stack: ['react', 'node', 'mongodb', 'gemini'],
    visual: 'chat',
    size: 'small',
    code: 'https://github.com/binary-amigo/Aceprep',
    live: 'https://aceprep-phi.vercel.app/',
  },
  {
    name: 'Email Verifier',
    text: 'Verifies emails without sending any.',
    stack: ['next', 'typescript', 'docker'],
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

export const experience = [
  {
    when: 'Jun 2025 to now',
    role: 'Software Development Engineer',
    org: 'Codifinary Technologies',
    place: 'Bengaluru',
    now: true,
    text: "I'm a founding engineer at an observability startup. I work across Go services, React dashboards and data pipelines, and on an AI assistant that helps engineers find out why something broke.",
  },
  {
    when: 'Feb to May 2025',
    role: 'Software Development Intern',
    org: 'Codifinary Technologies',
    place: 'Remote',
  },
]
