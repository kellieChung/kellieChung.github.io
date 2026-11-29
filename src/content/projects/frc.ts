import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'frc',
  order: 1,
  name: 'FRC 2026 Robot',
  shortName: "FRC '26",
  title: 'The Sharpshooter',
  team: 'hardware',
  status: 'complete',
  tagline: 'Shoot-on-the-move using pose estimation: the core algorithm behind a regional win in the REBUILT season.',
  specialMove: 'Velocity-Compensated Shot',
  stats: { ...TODO_STATS },
  myRole: 'Lead programmer for FRC Team 987, The Highrollers. I built the shoot-on-the-move framework, with some help from a mentor, and did most of the autonomous and climb programming. Much of the rest of the robot code was written by mentors and teammates.',
  teamCredits: 'FRC Team 987, The Highrollers: mentors and teammates. TODO: names to credit, if any.',
  tags: ['FRC', 'robotics', 'pose estimation'],
  techStack: ['TODO'],
  portrait: '/art/frc-sticker.webp',
  color: '#ffb3c6',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
