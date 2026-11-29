import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'daotown',
  order: 8,
  name: 'DAOtown',
  shortName: "DAOtown",
  title: 'The Mayor',
  team: 'software',
  status: 'demo',
  tagline: 'A student hub platform for Davidson Academy Online.',
  specialMove: 'Student Hub Summon',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['web app', 'community'],
  techStack: ['TODO'],
  portrait: '/art/daotown-sticker.webp',
  color: '#ffc8dd',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
