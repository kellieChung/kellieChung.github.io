import type { LockedSlot, Project } from './types'

const modules = import.meta.glob<{ default: Project }>('./projects/*.ts', { eager: true })

export const projects: Project[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order)

export const lockedSlots: LockedSlot[] = [
  { id: 'locked-1', locked: true, label: '???' },
  { id: 'locked-2', locked: true, label: '???' },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
