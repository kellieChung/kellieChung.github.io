import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'frc-2025',
  order: 1.5,
  name: 'FRC 2025 Robot',
  shortName: "FRC '25",
  title: 'The Veteran', // TODO: placeholder title, rename if you like
  team: 'hardware',
  status: 'complete',
  tagline: 'TODO: one-line summary of the 2025 robot and what it did.',
  specialMove: 'TODO: special move name',
  stats: { hardware: 5, software: 3, aiCv: 2, realWorldData: 4, difficulty: 4 },
  myRole: 'Team member on FRC Team 987, The Highrollers. I contributed to programming, building, designing and testing the robot.',
  teamCredits: 'FRC Team 987, The Highrollers. TODO: names to credit, if any.',
  tags: ['FRC', 'robotics'],
  techStack: ['C++', 'WPILib'],
  portrait: '/art/frc2025-sticker.webp',
  color: '#c8b6ff',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  gallery: [],
  clips: [
    { src: '/video/frc2025/scoring-climb.mp4', poster: '/video/frc2025/scoring-climb.jpg', label: 'Scoring and climbing', caption: 'A practice run: driving and scoring, then lining up on the cage to climb.', portrait: true },
    { src: '/video/frc2025/reef.mp4', poster: '/video/frc2025/reef.jpg', label: 'Scoring on the reef', caption: 'The robot placing coral on the reef in the practice field.' },
    { src: '/video/frc2025/practice.mp4', poster: '/video/frc2025/practice.jpg', label: 'Practice field', caption: 'Robots running on the practice field around the reef.' },
  ],
}

export default project
