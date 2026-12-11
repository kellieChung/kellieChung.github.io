import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'daotown',
  order: 8,
  name: 'DAOtown',
  shortName: "DAOtown",
  title: 'The Mayor',
  team: 'software',
  status: 'live',
  tagline: 'A student hub platform for Davidson Academy Online.',
  specialMove: 'Student Hub Summon',
  stats: { hardware: 1, software: 5, aiCv: 1, realWorldData: 3, difficulty: 4 },
  myRole: 'Sole developer. I designed and built DAOtown end to end: the pixel-art town interface, async events and the Blitz Cup chess tournament (scheduling, live games, bracket and round robin), the Idea Board, the Town Square forum, the Arcade with its browser games and cross-game leaderboard, The Bulletin, and the Town Map.',
  teamCredits: 'Solo project.',
  tags: ['web app', 'community'],
  techStack: ['TypeScript', 'React', 'Vite', 'React Router', 'Firebase Realtime Database', 'chess.js', 'Vercel'],
  portrait: '/art/daotown-sticker.webp',
  color: '#ffc8dd',
  links: {  },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'Davidson Academy Online is a fully virtual school of about 120 students, and it had no single place for student life: events, ideas, conversation and games.',
    approach: 'One students-only hub, themed as a small town: async events students join on their own time, an Idea Board for suggesting and voting on events, a forum, an arcade and official Student Council news. Data access and identity sit behind interfaces, so the local demo data and mock identity can be swapped for a real backend and school sign-in without a rewrite; live features like Blitz Cup games and arcade scores run on Firebase.',
  },
  scrap: { doodles: ['house', 'cat', 'heart'], notes: ['population: DAO', 'town hall is open', 'built for my school ♡'], sticker: 'house' },
  gallery: [
    { src: '/shots/daotown/home.jpg', alt: 'DAOtown Home page (student names redacted)', caption: 'Home: greeting, the Blitz Cup chess bracket and round robin, sign-ups and the event poll.' },
    { src: '/shots/daotown/events.jpg', alt: 'DAOtown Events page (student names redacted)', caption: 'Events: async events that run for days, with sign-ups and a poll for what to run next.' },
    { src: '/shots/daotown/idea-board.jpg', alt: 'DAOtown Idea Board page (student names redacted)', caption: 'Idea Board: students suggest events and upvote them; StuCo reviews the top ideas.' },
    { src: '/shots/daotown/town-square.jpg', alt: 'DAOtown Town Square page (student names redacted)', caption: 'Town Square: school-wide discussion boards with threads, stars and comments.' },
    { src: '/shots/daotown/arcade.jpg', alt: 'DAOtown Arcade page (student names redacted)', caption: 'Arcade: browser games for students, with a cross-game leaderboard.' },
    { src: '/shots/daotown/bulletin.jpg', alt: 'DAOtown The Bulletin page (student names redacted)', caption: 'The Bulletin: official news from Student Council.' },
    { src: '/shots/daotown/town-map.jpg', alt: 'DAOtown Town Map page (student names redacted)', caption: 'Town Map: every student gets a house in the neighborhood, with status bubbles and game trophies.' },
  ],
  credits: 'Pixel art: Sprout Lands asset pack by Cup Nooble.',
  galleryNote: 'Student names are blurred and hatched in red for privacy: the real site shows everyone\'s names.',
}

export default project
