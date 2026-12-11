import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'bobo-butler',
  order: 5,
  name: 'BOBO Butler',
  shortName: "BOBO",
  title: 'The Speedrunner',
  team: 'hardware',
  status: 'complete',
  tagline: 'A 3D-printed desk organizer with a tiny messaging device, built as a gift in under 24 hours.',
  specialMove: '24-Hour Build',
  stats: { hardware: 4, software: 3, aiCv: 1, realWorldData: 1, difficulty: 3 },
  myRole: 'Solo build, made as a gift in under 24 hours: I designed and 3D-printed the organizer (base, lid and knob, through three design versions) and built the messaging device inside it from a Raspberry Pi Pico, an LCD and a rotary encoder.',
  teamCredits: 'Solo project.',
  tags: ['3D printing', 'Raspberry Pi Pico', 'speed build'],
  techStack: ['Raspberry Pi Pico', 'LCD', 'Rotary encoder', 'Python', 'pyserial', 'pywebview', '3D printing', 'CAD'],
  portrait: '/art/bobo-sticker.webp',
  color: '#e4c1f9',
  links: {  },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'A gift for my mom: a desk station that lets her call me, or ask for tea, water or a hug, with a turn and press of a knob.',
    approach: 'A 3D-printed desk organizer with a pen holder and an Instax photo holder, plus a small device built in: an LCD and a rotary encoder on a Raspberry Pi Pico. She turns the knob to pick a request and presses it to send; it pops up on my Mac, I tap a reply, and the reply shows on her screen.',
    technicalDetails: `**Pico to Mac.** The Pico sends a line like \`BOBO_REQUEST:Request Tea\` over USB serial. A Python listener reads it, maps it to a message and POSTs it to a small HTTP server on my Mac over the home network.

**The alert.** The server plays a sound and shows a macOS notification. Clicking it opens a small always-on-top window (pywebview) with three replies: on my way, give me a minute, or in a meeting. The window closes itself about two seconds after I answer.

**The reply.** The listener polls the server's \`/status\` endpoint every quarter second and writes the reply code (\`BOBO_COMING\`, \`BOBO_SECOND\` or \`BOBO_MEETING\`) back to the Pico over serial, which shows it on the LCD.`,
  },
  photos: [
    { src: '/photos/bobo/progress-1.jpg', alt: 'Raspberry Pi Pico on a breadboard wired to a 16x2 LCD, before going into the casing', caption: 'pre-casing wire spaghetti' },
  ],
  clips: [
    { src: '/video/bobo/print-timelapse.mp4', poster: '/video/bobo/print-timelapse.jpg', label: 'Print timelapse', caption: 'The base printing layer by layer, tree supports and all.', sideline: true },
  ],
  models: [
    { label: 'Base', src: '/models/bobo/base.bin', color: '#f7c6d0' },
    { label: 'Lid', src: '/models/bobo/lid.bin', color: '#bfe3ef' },
    { label: 'Knob', src: '/models/bobo/knob.bin', color: '#fde9a2' },
  ],
  gallery: [],
  interactive: 'bobo-butler',
}

export default project
