import type { Project } from '../types'
import { TODO_STATS, todoBTS } from '../defaults'

const project: Project = {
  id: 'camera-mouse',
  order: 9,
  name: 'Camera-Controlled Mouse',
  shortName: "Cam Mouse",
  title: 'The Mind-Reader',
  team: 'software',
  status: 'complete',
  tagline: 'Computer vision that controls your cursor with a webcam.',
  specialMove: 'Hand-Tracking Cursor',
  stats: { ...TODO_STATS },
  myRole: 'TODO: solo project? what did you build?',
  teamCredits: 'TODO',
  tags: ['computer vision'],
  techStack: ['TODO'],
  portrait: '/art/cam-mouse-sticker.webp',
  color: '#bde0fe',
  links: { repo: 'https://github.com/kellieChung/gesture-control-computer-interface' },
  episodes: [],
  behindTheScenes: todoBTS(),
  gallery: [],
  interactive: 'gesture-mouse',
}

export default project
