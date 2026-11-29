import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'frc-2025',
  order: 1.5,
  name: 'FRC 2025 Robot',
  shortName: "FRC '25",
  title: 'The Veteran', // TODO: placeholder title, rename if you like
  team: 'hardware',
  status: 'complete',
  tagline: 'TODO: one-line summary of the 2025 robot and what it did.',
  specialMove: 'TODO: special move name',
  stats: { ...TODO_STATS },
  myRole: 'TODO: my role on FRC Team 987, The Highrollers, in the 2025 season.',
  teamCredits: 'FRC Team 987, The Highrollers. TODO: names to credit, if any.',
  tags: ['FRC', 'robotics'],
  techStack: ['TODO'],
  portrait: '/art/frc2025-sticker.webp',
  color: '#c8b6ff',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
