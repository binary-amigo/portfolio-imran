export const links = {
  github: 'https://github.com/binary-amigo',
  resume:
    'https://drive.google.com/file/d/14-F1AbZ6qMOLkk71AReigS6zPDEDKRhY/view?usp=sharing',
  aceprep: 'https://github.com/binary-amigo/Aceprep',
}

/** `path` is how data moves through each product, in order. */
export const work = [
  {
    name: 'AI SRE assistant',
    text: 'An LLM-powered assistant and MCP server that let AI agents query live telemetry to investigate incidents.',
    path: ['AI agent', 'MCP server', 'Live telemetry'],
  },
  {
    name: 'Browser monitoring',
    text: 'Real-user monitoring from end to end: the npm SDK, ingestion APIs, dashboards, ClickHouse query tuning and source-map support.',
    path: ['npm SDK', 'Go APIs', 'ClickHouse', 'React'],
  },
  {
    name: 'Synthetic monitoring',
    text: 'A Go scheduler that runs Puppeteer-based checks and stores every result.',
    path: ['Go scheduler', 'Puppeteer', 'PostgreSQL'],
  },
  {
    name: 'Alert engine',
    text: 'PromQL-based alert rules that reach people in Slack, Microsoft Teams and PagerDuty.',
    path: ['Prometheus', 'PromQL rules', 'Slack, Teams, PagerDuty'],
  },
  {
    name: 'APM and runtimes',
    text: 'Distributed tracing, plus Java and .NET runtime monitoring through OpenTelemetry.',
    path: ['Java and .NET', 'OpenTelemetry', 'Traces'],
  },
  {
    name: 'Mobile app monitoring',
    text: 'The telemetry pipeline for mobile apps, with domain allow-listing at intake. I built this as an intern.',
    path: ['Mobile app', 'Kafka', 'ClickHouse'],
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
    when: 'B.Tech',
    what: 'Computer Science and Engineering',
    where: 'Lakshmi Narain College of Technology Excellence, Bhopal. CGPA 8.45',
  },
]
