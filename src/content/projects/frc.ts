import type { Project } from '../types'
import { todoBTS } from '../defaults'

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
  stats: { hardware: 4, software: 5, aiCv: 4, realWorldData: 5, difficulty: 5 },
  myRole: 'Lead programmer for FRC Team 987, The Highrollers. I led software development for the competition robot in C++ with WPILib: designing, programming and debugging robot systems. I developed the pose-estimation and shoot-on-the-move systems, using mathematical transformations and coordinate geometry to improve localization and autonomous performance. It was a team effort: a mentor helped with the shoot-on-the-move framework, and much of the rest of the robot code was written by mentors and teammates.',
  teamCredits: 'FRC Team 987, The Highrollers: mentors and teammates.',
  tags: ['FRC', 'robotics', 'pose estimation'],
  techStack: ['C++', 'WPILib'],
  portrait: '/art/frc-sticker.webp',
  color: '#ffb3c6',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  scrap: { doodles: ['robot', 'dog', 'star', 'bulb'], notes: ['it climbs!!', 'pose math go brrr', 'so many zip ties', '987 ♥'], sticker: 'star' },
  photos: [
    { src: '/photos/frc/team-1.jpg', alt: 'Kellie typing on a laptop at the robot in the shop', caption: 'deploying code in the shop' },
    { src: '/photos/frc/team-2.jpg', alt: 'Arena scoreboard: red alliance with 987 wins 448 to 48, high score', caption: 'Qual 68: 448–48. high score!!' },
    { src: '/photos/frc/team-3.jpg', alt: 'Kellie at the driver laptop at an event while a judge and teammates watch', caption: 'debugging with an audience' },
    { src: '/photos/frc/team-4.jpg', alt: 'Kellie selfie in the 987 High Rollers pit', caption: 'pit selfie ♡ 987' },
  ],
  gallery: [],
  progress: {
    title: 'Climb: early build vs. competition robot',
    before: { src: '/video/frc/before.mp4', poster: '/video/frc/before.jpg', label: 'Early build', caption: 'An early, unbumpered version of the robot testing the climb on the practice rungs.' },
    after: { src: '/video/frc/after.mp4', poster: '/video/frc/after.jpg', label: 'Competition robot', caption: 'The finished competition robot running the climb in the practice field.' },
  },
  clips: [
    { src: '/video/frc/shooting.mp4', poster: '/video/frc/shooting.jpg', label: 'Shoot-on-the-move', caption: 'The robot shooting into the hub while driving: the velocity-compensated shot in action.' },
  ],
}

export default project
