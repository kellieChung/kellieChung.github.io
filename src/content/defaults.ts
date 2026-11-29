import type { Episode, Project, Stats } from './types'

export const TODO_STATS: Stats = { hardware: 3, software: 3, aiCv: 3, realWorldData: 3, difficulty: 3 }

export const todoEpisodes = (): Episode[] =>
  ['The Problem', 'Nothing Works', 'The Breakthrough', 'Finale'].map((title) => ({
    title,
    panels: [1, 2, 3, 4].map((n) => ({ caption: `TODO: "${title}" panel ${n} caption` })),
  }))

export const todoBTS = (): Project['behindTheScenes'] => ({
  problem: 'TODO: what problem were you solving?',
  approach: 'TODO: describe your approach.',
  iterations: ['TODO: what failed first, and what you changed.'],
  technicalDetails: 'TODO: technical details (markdown; code blocks welcome).',
  results: 'TODO: results / measurable outcomes.',
  nextSteps: 'TODO: next steps.',
})
