import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'lodestar',
  order: 6,
  name: 'Lodestar',
  shortName: "Lodestar",
  title: 'The Navigator',
  team: 'software',
  status: 'beta',
  tagline: 'A student planner that auto-syncs with Canvas.',
  specialMove: 'Canvas Auto-Sync',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['web app', 'productivity'],
  techStack: ['TODO'],
  portrait: '/art/lodestar-sticker.webp',
  color: '#a0e7e5',
  links: { live: 'https://lodestarplanner.com' },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
  clips: [
    { src: '/video/lodestar/promo.mp4', poster: '/video/lodestar/promo.jpg', label: 'Promo video', caption: 'The Lodestar promo video (with sound).', audio: true },
  ],
}

export default project
