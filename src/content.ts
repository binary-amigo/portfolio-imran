export const links = {
  github: 'https://github.com/binary-amigo',
  resume:
    'https://drive.google.com/file/d/14-F1AbZ6qMOLkk71AReigS6zPDEDKRhY/view?usp=sharing',
  aceprep: 'https://github.com/binary-amigo/Aceprep',
}

export type Visual = 'agent' | 'alert' | 'checks' | 'browser' | 'mobile' | 'trace'

export const work: { name: string; text: string; stack: string; visual: Visual; wide?: boolean }[] = [
  {
    name: 'AI SRE assistant',
    text: 'An LLM-powered assistant and MCP server that let AI agents query live telemetry to investigate incidents.',
    stack: 'LLMs, MCP, Go',
    visual: 'agent',
    wide: true,
  },
  {
    name: 'Alert engine',
    text: 'PromQL-based rules that reach people in Slack, Teams and PagerDuty.',
    stack: 'Prometheus, PromQL',
    visual: 'alert',
  },
  {
    name: 'Synthetic monitoring',
    text: 'A Go scheduler that runs Puppeteer checks and stores every result.',
    stack: 'Go, Puppeteer, PostgreSQL',
    visual: 'checks',
  },
  {
    name: 'Browser monitoring',
    text: 'An npm SDK, ingestion APIs, dashboards, query tuning and source maps.',
    stack: 'TypeScript, Go, React, ClickHouse',
    visual: 'browser',
  },
  {
    name: 'Mobile monitoring',
    text: 'The telemetry pipeline for mobile apps, built as an intern.',
    stack: 'Kafka, ClickHouse',
    visual: 'mobile',
  },
  {
    name: 'APM and runtimes',
    text: 'Distributed tracing, plus Java and .NET runtime monitoring through OpenTelemetry.',
    stack: 'OpenTelemetry, Java, .NET',
    visual: 'trace',
    wide: true,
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
    where: 'Codifinary Technologies (CodeXray.io), Bengaluru',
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
