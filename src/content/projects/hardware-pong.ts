import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'hardware-pong',
  order: 3,
  name: 'Hardware Pong',
  shortName: "Pong",
  title: 'The Retro Twins',
  team: 'hardware',
  status: 'complete',
  tagline: 'Fully playable two-player Pong on an 8×8 LED matrix, built from scratch with two joystick controllers.',
  specialMove: 'LED Matrix Rally',
  stats: { hardware: 4, software: 3, aiCv: 1, realWorldData: 2, difficulty: 3 },
  myRole: 'Solo project: I built it from scratch, wiring the 8×8 LED matrix and two joysticks on a breadboard and writing the game so two players can rally head to head.',
  teamCredits: 'Solo project.',
  tags: ['LED matrix', 'game', 'electronics'],
  techStack: ['Arduino', 'C++', '8×8 LED matrix', 'Analog joysticks', 'Breadboard wiring'],
  portrait: '/art/pong-sticker.webp',
  color: '#caffbf',
  links: {  },
  episodes: [],
  behindTheScenes: todoBTS(),
  photos: [
    { src: '/photos/pong/progress-1.jpg', alt: 'Breadboard prototype: Arduino Mega wired to two joysticks and an 8x8 LED matrix showing both paddles', caption: 'breadboard prototype, paddles lit' },
  ],
  gallery: [],
  clips: [
    { src: '/video/pong/rally.mp4', poster: '/video/pong/rally.jpg', label: 'Rally', caption: 'Playing Pong on the LED matrix with the two joystick controllers, wired up on a breadboard.' },
  ],
}

export default project
