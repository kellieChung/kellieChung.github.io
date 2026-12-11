import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'frc-2025',
  order: 1.5,
  name: 'FRC 2025 Robot',
  shortName: "FRC '25",
  title: 'The Veteran',
  team: 'hardware',
  status: 'complete',
  tagline: "Team 987's robot for the 2025 FRC season, REEFSCAPE: scoring coral on the reef and climbing the cage.",
  specialMove: 'Coral Reef Stack',
  stats: { hardware: 5, software: 3, aiCv: 2, realWorldData: 4, difficulty: 4 },
  myRole: 'Team member on FRC Team 987, The Highrollers. I contributed to programming, building, designing and testing the robot.',
  teamCredits: 'FRC Team 987, The Highrollers: mentors and teammates.',
  tags: ['FRC', 'robotics', 'REEFSCAPE'],
  techStack: ['C++', 'WPILib'],
  portrait: '/art/frc2025-sticker.webp',
  color: '#c8b6ff',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  scrap: { doodles: ['robot', 'star', 'heart'], notes: ['coral szn', 'the OG bot', 'go 987!'], sticker: 'heart' },
  photos: [
    { src: '/photos/frc2025/team-1.jpg', alt: 'Holding a clear acrylic trophy in the stands', caption: 'trophy in hand!!' },
    { src: '/photos/frc2025/team-2.jpg', alt: 'Arena scoreboard: Final 2, Alliance 1 with 987 wins 153 to 135, wins 2 to 0', caption: 'Final 2: 153–135. 2–0!' },
    { src: '/photos/frc2025/team-3.jpg', alt: 'Packed Curie Division arena at the FRC Championship', caption: 'Curie Division at Champs' },
  ],
  gallery: [],
  clips: [
    { src: '/video/frc2025/scoring-climb.mp4', poster: '/video/frc2025/scoring-climb.jpg', label: 'Scoring and climbing', caption: 'A practice run: driving and scoring, then lining up on the cage to climb.', portrait: true },
    { src: '/video/frc2025/reef.mp4', poster: '/video/frc2025/reef.jpg', label: 'Scoring on the reef', caption: 'The robot placing coral on the reef in the practice field.' },
    { src: '/video/frc2025/practice.mp4', poster: '/video/frc2025/practice.jpg', label: 'Practice field', caption: 'Robots running on the practice field around the reef.' },
  ],
}

export default project
