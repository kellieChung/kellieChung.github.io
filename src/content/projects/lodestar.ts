import type { Project } from '../types'
import { todoBTS } from '../defaults'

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
  stats: { hardware: 1, software: 5, aiCv: 4, realWorldData: 4, difficulty: 5 },
  myRole: 'Solo developer. I designed the application architecture and built the Canvas integration (through a Chrome extension), the database and assignment management, LLM integration for announcement analysis, and the prioritization system, which I developed and revised over time.',
  teamCredits: 'Solo project.',
  tags: ['web app', 'productivity'],
  techStack: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Prisma', 'Auth.js', 'Tailwind CSS', 'Claude API', 'Chrome extension'],
  portrait: '/art/lodestar-sticker.webp',
  color: '#a0e7e5',
  links: { live: 'https://lodestarplanner.com' },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'A planner that only sorts by due date does not fit every student: some want to tackle whatever is most urgent, others want to stay in one class once they have started.',
    approach: 'I turned that into an architecture: prioritization "personalities." Users switch between personalities, such as most-urgent-first or stay-on-the-same-class, and the planner reorders their work to match.',
  },
  gallery: [],
  clips: [
    { src: '/video/lodestar/promo.mp4', poster: '/video/lodestar/promo.jpg', label: 'Promo video', caption: 'The Lodestar promo video (with sound).', audio: true },
  ],
}

export default project
