import {
  siClaude, siDocker, siFlatpak, siGooglegemini, siGtk, siMongodb, siNextdotjs,
  siNodedotjs, siPostgresql, siPython, siReact, siTailwindcss, siTypescript,
} from 'simple-icons'

/** Logos from Simple Icons (CC0). Only the ones imported here end up in the bundle. */
export const tech = {
  react: siReact,
  node: siNodedotjs,
  postgres: siPostgresql,
  claude: siClaude,
  typescript: siTypescript,
  tailwind: siTailwindcss,
  python: siPython,
  gtk: siGtk,
  flatpak: siFlatpak,
  mongodb: siMongodb,
  gemini: siGooglegemini,
  next: siNextdotjs,
  docker: siDocker,
}

export type Tech = keyof typeof tech
