import type { Project } from '../types'
import { TODO_STATS, todoBTS, todoEpisodes } from '../defaults'

const project: Project = {
  id: 'thief-catcher',
  order: 4,
  name: 'Thief Catcher',
  shortName: "Thief",
  title: 'The Night Guard',
  team: 'hardware',
  status: 'complete',
  tagline: 'A motion-sensor intruder alarm.',
  specialMove: 'Motion Alarm Ambush',
  stats: { ...TODO_STATS },
  myRole: 'TODO',
  teamCredits: 'TODO',
  tags: ['sensors', 'alarm'],
  techStack: ['TODO'],
  portrait: '/art/placeholder.svg',
  color: '#fdffb6',
  links: {  },
  episodes: todoEpisodes(),
  behindTheScenes: todoBTS(),
  gallery: [],
}

export default project
