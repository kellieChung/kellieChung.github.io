import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'hardware-pong',
  order: 3,
  name: 'Hardware Pong',
  shortName: "Pong",
  title: 'The Retro Twins',
  team: 'hardware',
  status: 'complete',
  tagline: 'Pong on an LED matrix. TODO: matrix size (16×16?).',
  specialMove: 'LED Matrix Rally',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['LED matrix', 'game'],
  techStack: ['TODO'],
  portrait: '/art/pong-sticker.webp',
  color: '#caffbf',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
