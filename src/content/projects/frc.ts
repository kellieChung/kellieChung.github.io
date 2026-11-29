import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'frc',
  order: 1,
  name: 'FRC Shoot-on-the-Move',
  title: 'The Sharpshooter',
  team: 'hardware',
  status: 'complete',
  tagline: 'Shoot-on-the-move using pose estimation: the core algorithm behind a regional win in the REBUILT season.',
  specialMove: 'Velocity-Compensated Shot',
  stats: { ...TODO_STATS },
  myRole: 'Lead programmer on the team. I worked on the shoot-on-the-move algorithm with other team members; I did not code it alone. TODO: exactly which parts I wrote, designed or led.',
  teamCredits: 'TODO: team number/name and teammates who worked on shoot-on-the-move.',
  tags: ['FRC', 'robotics', 'pose estimation'],
  techStack: ['TODO'],
  portrait: '/art/placeholder.svg',
  color: '#ffb3c6',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
