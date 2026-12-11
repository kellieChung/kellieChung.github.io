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
  awards: ['Winner, Congressional App Challenge (NV-03)'],
  specialMove: 'Canvas Auto-Sync',
  stats: { hardware: 1, software: 5, aiCv: 4, realWorldData: 4, difficulty: 5 },
  myRole: 'Solo developer. I designed the application architecture and built the Canvas integration (through a Chrome extension), the database and assignment management, LLM integration for announcement analysis, and the prioritization system, which I developed and revised over time.',
  teamCredits: 'Solo project.',
  tags: ['web app', 'productivity', 'Congressional App Challenge'],
  techStack: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Prisma', 'Auth.js', 'Tailwind CSS', 'Claude API', 'Chrome extension'],
  portrait: '/art/lodestar-sticker.webp',
  color: '#a0e7e5',
  links: { live: 'https://lodestarplanner.com' },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'A planner that only sorts by due date does not fit every student: some want to tackle whatever is most urgent, others want to stay in one class once they have started.',
    iterations: [
      'An early weighted score let a project due in 10 days outrank a reading due today. I rebuilt the ranking around an "act-by day" first and least slack second, so a task due today never loses to a harder task due next week.',
      'A 4-hour essay due Thursday was ranked as a Thursday task because one long sitting fit Thursday evening. Big tasks now get a latest-start day based on 90 minutes of study a day, and are split into "start" chunks counted in 25-minute Pomodoros.',
      'A tester switched to the Focus personality and saw nothing change, so the planner now explains why its order looks the way it does whenever a personality cannot change the top task.',
    ],
    approach: 'I turned that into an architecture: prioritization "personalities." Users switch between personalities, such as most-urgent-first or stay-on-the-same-class, and the planner reorders their work to match.',
    technicalDetails: `**Ranking.** Inspired by *Eat That Frog*, the planner surfaces the most important, most-avoided task, not just the earliest due date. Each task gets an act-by day, and ties within a day go to the task with the least slack (hours until due, minus estimated work). Importance and difficulty only break ties and are capped at 6 hours of slack, so they can never beat a day's difference in deadline.

**Procrastination index.** For every finished task the planner logs how many hours before the deadline it was done, grouped by task type. A type a student habitually leaves late is treated as due sooner, with no extra input from the student.

**Personalities.** Deadline-first (the default order), Momentum (started tasks move up) and Focus (stay in one class this week). They reorder the list after scoring and never change the score itself. Momentum is guarded by a deadline check in study minutes, so promoting a task can never push work due today or overdue out of the way.

**Cheap estimates.** Most tasks are typed without AI, from Canvas's own submission type or a confident keyword in the name. Only the rest go to Claude Haiku as one short line each.`,
    results: 'Lodestar won the Congressional App Challenge for Nevada\'s 3rd congressional district (NV-03). In simulated semesters (200 runs at 75% workload), the Momentum personality missed about as many deadlines as Deadline-first (13.29 vs 13.47 per semester) while cutting switches between classes by about a third (124 vs 182). That is a model, not a study of real students.',
  },
  logoEvolution: [
    { src: '/photos/lodestar/logo-v0-compass.png', label: 'The very first: compass star' },
    { src: '/photos/lodestar/logo-v1-sketch.png', label: 'Draft: carved-L sketch' },
    { src: '/photos/lodestar/logo-final.png', label: 'Final mark' },
  ],
  gallery: [],
  clips: [
    { src: '/video/lodestar/promo.mp4', poster: '/video/lodestar/promo.jpg', label: 'Promo video', caption: 'The Lodestar promo video (with sound).', audio: true },
  ],
}

export default project
