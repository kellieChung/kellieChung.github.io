import type { Project } from '../types'
import { todoBTS } from '../defaults'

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
  stats: { hardware: 4, software: 3, aiCv: 1, realWorldData: 1, difficulty: 3 },
  myRole: 'Solo build, made as a gift in under 24 hours: I designed and 3D-printed the organizer (base, lid and knob, through three design versions) and built the messaging device inside it from a Raspberry Pi Pico, an LCD and a rotary encoder.',
  teamCredits: 'Solo project.',
  tags: ['3D printing', 'Raspberry Pi Pico', 'speed build'],
  techStack: ['Raspberry Pi Pico', 'LCD', 'Rotary encoder', '3D printing', 'CAD'],
  portrait: '/art/bobo-sticker.webp',
  color: '#e4c1f9',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
