import type { Project } from '../types'
import { TODO_STATS, todoBTS } from '../defaults'

const project: Project = {
  id: 'daotown',
  order: 8,
  name: 'DAOtown',
  shortName: "DAOtown",
  title: 'The Mayor',
  team: 'software',
  status: 'demo',
  tagline: 'A student hub platform for Davidson Academy Online.',
  specialMove: 'Student Hub Summon',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['web app', 'community'],
  techStack: ['TODO'],
  portrait: '/art/daotown-sticker.webp',
  color: '#ffc8dd',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  gallery: [
    { src: '/shots/daotown/home.jpg', alt: 'DAOtown Home page (student names redacted)', caption: 'Home: greeting, the Blitz Cup chess bracket and round robin, sign-ups and the event poll.' },
    { src: '/shots/daotown/events.jpg', alt: 'DAOtown Events page (student names redacted)', caption: 'Events: async events that run for days, with sign-ups and a poll for what to run next.' },
    { src: '/shots/daotown/idea-board.jpg', alt: 'DAOtown Idea Board page (student names redacted)', caption: 'Idea Board: students suggest events and upvote them; StuCo reviews the top ideas.' },
    { src: '/shots/daotown/town-square.jpg', alt: 'DAOtown Town Square page (student names redacted)', caption: 'Town Square: school-wide discussion boards with threads, stars and comments.' },
    { src: '/shots/daotown/arcade.jpg', alt: 'DAOtown Arcade page (student names redacted)', caption: 'Arcade: browser games for students, with a cross-game leaderboard.' },
    { src: '/shots/daotown/bulletin.jpg', alt: 'DAOtown The Bulletin page (student names redacted)', caption: 'The Bulletin: official news from Student Council.' },
    { src: '/shots/daotown/town-map.jpg', alt: 'DAOtown Town Map page (student names redacted)', caption: 'Town Map: every student gets a house in the neighborhood, with status bubbles and game trophies.' },
  ],
  galleryNote: 'Student names are blurred and hatched in red for privacy: the real site shows everyone\'s names.',
}

export default project
