import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'frc',
  order: 1,
  name: 'FRC 2026 Robot',
  shortName: "FRC '26",
  title: 'The Sharpshooter',
  team: 'hardware',
  status: 'complete',
  tagline: 'Shoot-on-the-move using pose estimation: the core algorithm behind a regional win in the REBUILT season.',
  specialMove: 'Velocity-Compensated Shot',
  stats: { ...TODO_STATS },
  myRole: 'Lead programmer for FRC Team 987, The Highrollers. I built the shoot-on-the-move framework, with some help from a mentor, and did most of the autonomous and climb programming. Much of the rest of the robot code was written by mentors and teammates.',
  teamCredits: 'FRC Team 987, The Highrollers: mentors and teammates. TODO: names to credit, if any.',
  tags: ['FRC', 'robotics', 'pose estimation'],
  techStack: ['TODO'],
  portrait: '/art/frc-sticker.webp',
  color: '#ffb3c6',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
  progress: {
    title: 'Climb: early build vs. competition robot',
    before: { src: '/video/frc/before.mp4', poster: '/video/frc/before.jpg', label: 'Early build', caption: 'An early, unbumpered version of the robot testing the climb on the practice rungs. TODO: date / what changed.' },
    after: { src: '/video/frc/after.mp4', poster: '/video/frc/after.jpg', label: 'Competition robot', caption: 'The finished competition robot running the climb in the practice field. TODO: date.' },
  },
  clips: [
    { src: '/video/frc/shooting.mp4', poster: '/video/frc/shooting.jpg', label: 'Shooting', caption: 'The robot shooting balls into the hub in the practice field. TODO: is this shoot-on-the-move?' },
  ],
}

export default project
