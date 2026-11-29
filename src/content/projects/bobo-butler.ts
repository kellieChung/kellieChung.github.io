import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'bobo-butler',
  order: 5,
  name: 'BOBO Butler',
  shortName: "BOBO",
  title: 'The Speedrunner',
  team: 'hardware',
  status: 'complete',
  tagline: 'A 3D-printed desk organizer with a tiny messaging device, built as a gift in under 24 hours.',
  specialMove: '24-Hour Build',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['3D printing', 'Raspberry Pi Pico', 'speed build'],
  techStack: ['TODO'],
  portrait: '/art/bobo-sticker.webp',
  color: '#e4c1f9',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
