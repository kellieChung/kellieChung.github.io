import type { Project } from '../types'
import { todoBTS } from '../defaults'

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
  stats: { hardware: 1, software: 5, aiCv: 1, realWorldData: 5, difficulty: 5 },
  myRole: "Developer on our two-person NASA Space Apps Challenge 2026 team. My partner and I parsed NASA LOLA and SPICE data and mapped out the simulation together; I built the simulation that models Sun and Earth visibility at Artemis III candidate landing sites, plus a gamified Moon Base mode to teach younger students.",
  teamCredits: 'Code: Kellie Chung (with Claude). Scientific verification and art: my teammate.',
  tags: ['NASA Space Apps 2026', '3D', 'space'],
  techStack: ['TypeScript', 'Three.js', 'Vite', 'Python', 'NumPy', 'SpiceyPy', 'rasterio'],
  portrait: '/art/halosim-sticker.webp',
  color: '#ffd6a5',
  links: { live: 'https://halosim.vercel.app', repo: 'https://github.com/kellieChung/lunar-landing-challenge', more: [{ label: 'NASA Space Apps team page', url: 'https://www.spaceappschallenge.org/2026/find-a-team/t2-ka3/' }] },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'Judging whether a lander could survive at a candidate site near the Moon\'s south pole: when is sunlight available for power, and when is there contact with Earth?',
    approach: 'Stand at a site, look around in 3D, and see sunlight and Earth-contact windows. Uses NASA LOLA terrain data with JPL-validated Sun/Earth positions across 9 south-pole sites, plus a Moon Base game about lunar ice.',
    technicalDetails: `**Real data, precomputed offline.** A Python pipeline (NumPy, rasterio, SpiceyPy) reads NASA LOLA elevation maps (5 m per pixel where available, 10 m for two sites) and SPICE ephemeris kernels. For each site it builds an 11 × 11 grid of standing spots 1 km apart and computes the terrain horizon and the Sun and Earth positions over time. Sun and Earth positions are validated against JPL Horizons.

**Static web app.** The browser loads the precomputed JSON and terrain files and renders them with Three.js: a 3D Moon globe to pick a site, a 360° view from the surface, and a time bar that plays a month of sunlight, Earth contact and statistics. A mast slider (3 to 30 m) raises the solar panel and antenna to show how much a tower helps.

**Moon Base mode (ages ~9 to 13).** A game on the same physics: compare three landing spots, land, see how each would have turned out on the real sky, then make rocket fuel from crater ice before time runs out. Sunlight, Earth contact and slopes are real; ice amounts and machines are labelled hypothetical.`,
  },
  photos: [
    { src: '/photos/halosim/concept-sketch.jpg', alt: 'Hand-drawn concept sketch: a 3D moon site-select screen and a panorama simulation screen with a time slider and stats panel', caption: 'initial concept sketch' },
    { src: '/photos/halosim/team-logo.jpg', alt: 'Team logo: a frog catching a fly with its tongue under the equation T squared equals K a cubed', caption: 'team logo, drawn by my friend' },
    { src: '/photos/halosim/convo.jpg', alt: 'Team chat full of sound effect links (ta-da, sad violin), ElevenLabs and the project repo', caption: 'our cursed convo history' },
  ],
  gallery: [],
  credits: 'UI art: Sprout Lands asset pack (recolored). 3D models: NASA.',
}

export default project
