import type { Project } from '../types'
import { todoBTS } from '../defaults'

const project: Project = {
  id: 'camera-mouse',
  order: 9,
  name: 'Camera-Controlled Mouse',
  shortName: "Cam Mouse",
  title: 'The Mind-Reader',
  team: 'software',
  status: 'complete',
  tagline: 'A desktop app that turns your webcam into a mouse: hand gestures move the cursor, click, drag, scroll and control media and volume.',
  specialMove: 'Hand-Tracking Cursor',
  stats: { hardware: 1, software: 4, aiCv: 5, realWorldData: 4, difficulty: 4 },
  myRole: 'Solo developer. I designed and built the whole app: hand tracking, the gesture recognition rules, cursor mapping and smoothing, and the OS integrations for clicking, scrolling, media keys and volume.',
  teamCredits: 'Solo project.',
  tags: ['computer vision', 'hand tracking', 'desktop app'],
  techStack: ['Python', 'OpenCV', 'MediaPipe Hand Landmarker', 'PyAutoGUI', 'macOS Quartz', 'screeninfo'],
  portrait: '/art/cam-mouse-sticker.webp',
  color: '#bde0fe',
  links: { repo: 'https://github.com/kellieChung/gesture-control-computer-interface' },
  episodes: [],
  behindTheScenes: {
    ...todoBTS(),
    problem: 'Control a computer with just a webcam: no mouse, no touchpad, no extra hardware.',
    approach: 'MediaPipe tracks 21 landmarks on one hand in every webcam frame. A rule-based classifier reads which fingers are curled or extended and switches between modes (cursor, scroll, media swipe, volume and play/pause), and each mode drives a different OS action.',
    technicalDetails: `**Cursor mapping.** The cursor follows the middle finger's base knuckle, which stays steady while the fingertips pinch. Its position inside a box inset 20% from the camera frame's edges is mapped to the full screen (spanning every monitor), then smoothed with an exponential moving average so it does not jitter.

**Clicks with hysteresis.** A thumb and index pinch is a left click if it is released within 0.2 s and a drag if held longer; thumb and middle is a right click. The pinch must close below 0.05 and open past 0.075 (in normalized coordinates), so a hand hovering near the threshold does not flicker between clicked and released.

**Gesture modes.**

| Gesture | Action |
| --- | --- |
| Open hand | Move the cursor |
| Index + middle up, others curled | Scroll, by distance from where the gesture started |
| Thumb + index out, swipe | Next / previous track |
| Thumb + pinky out, move up or down | System volume |
| Fist, held 0.25 s | Play / pause |

After any mode ends, the cursor waits 0.5 s before moving again, so changing gestures does not fling it across the screen.

**OS integration.** On macOS, scrolling posts smooth pixel scroll events and media keys go through Quartz, and volume is set with AppleScript on a background thread so the camera loop never blocks. Every threshold lives in \`config.json\`.`,
    nextSteps: 'So far it has only been rigorously tested on macOS; next is the same level of testing on Windows.',
  },
  scrap: { doodles: ['catCursor', 'cat', 'star'], notes: ['look ma, no mouse', 'pinch to click!', 'the cat wants the cursor'], sticker: 'catCursor' },
  gallery: [],
  interactive: 'gesture-mouse',
}

export default project
