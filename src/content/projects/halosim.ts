import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'halosim',
  order: 7,
  name: 'H.A.L.O.sim',
  shortName: "H.A.L.O.sim",
  title: 'The Moonwalker',
  team: 'software',
  status: 'complete',
  tagline: 'A web-based Lunar Landing Site Navigator: could a lander survive at this south-pole site?',
  specialMove: 'Sunlight & Earth-Link Forecast',
  stats: { ...TODO_STATS },
  myRole: 'Programmer for our NASA Space Apps Challenge 2026 team: I did all of the coding, working with Claude as an AI coding assistant. My teammate mainly handled scientific verification and art.',
  teamCredits: 'Code: Kellie Chung (with Claude). Scientific verification and art: my teammate.',
  tags: ['NASA Space Apps 2026', '3D', 'space'],
  techStack: ['TODO'],
  portrait: '/art/halosim-sticker.webp',
  color: '#ffd6a5',
  links: { live: 'https://halosim.vercel.app' },
  episodes: todoEpisodes(),
  behindTheScenes: {
    ...todoBTS(),
    problem: 'Judging whether a lander could survive at a candidate site near the Moon\'s south pole: when is sunlight available for power, and when is there contact with Earth?',
    approach: 'Stand at a site, look around in 3D, and see sunlight and Earth-contact windows. Uses NASA LOLA terrain data with JPL-validated Sun/Earth positions across 9 south-pole sites, plus a Moon Base game about lunar ice. TODO: more detail.',
  },
  gallery: [],
  credits: 'UI art: Sprout Lands asset pack (recolored). 3D models: NASA.',
}

export default project
