export type Team = 'hardware' | 'software'
export type Status = 'complete' | 'live' | 'in-progress' | 'beta' | 'demo'

export interface Stats {
  hardware: number
  software: number
  aiCv: number
  realWorldData: number
  difficulty: number
}

export interface Panel { image?: string; caption: string; speech?: string }
export interface Episode { title: string; panels: Panel[] }
export interface Clip { src: string; poster: string; label: string; caption: string; portrait?: boolean; audio?: boolean; sideline?: boolean /* also shown as a margin tidbit on wide screens */ }
export interface Progress { title: string; before: Clip; after: Clip; note?: string }
export interface GalleryItem { src: string; alt: string; caption: string }

export interface Project {
  id: string
  order: number
  name: string
  shortName?: string // shown on small roster tiles
  title: string
  team: Team
  status: Status
  tagline: string
  specialMove: string
  stats: Stats // 1–5, placeholders to tune
  myRole: string
  teamCredits: string
  tags: string[]
  techStack: string[]
  portrait: string
  color: string
  links: { live?: string; repo?: string; video?: string; more?: { label: string; url: string }[] }
  awards?: string[]
  logoEvolution?: { src: string; label: string }[] // logo drafts → final, shown in Behind the Scenes
  models?: { label: string; src: string; color?: string }[] // 3D-printed parts shown in a viewer
  photos?: { src: string; alt: string; caption: string }[] // scrapbook polaroids
  embeds?: { title: string; url: string; hint?: string }[] // extra scrollable pages shown under the live site
  episodes: Episode[]
  behindTheScenes: {
    problem: string
    approach: string
    iterations: string[]
    technicalDetails: string // markdown
    results: string
    nextSteps: string
  }
  gallery: GalleryItem[]
  galleryNote?: string // shown above the gallery, e.g. a privacy note
  progress?: Progress // before-vs-after video comparison
  liveEmbed?: false // set false to link the live site without embedding it
  interactive?: 'gesture-mouse' | 'bobo-butler' // in-page interactive demo
  clips?: Clip[] // short silent clips of the build in action
  credits?: string
}

export interface LockedSlot { id: string; locked: true; label: string }
