import type { Project } from './types'

const modules = import.meta.glob<{ default: Project }>('./projects/*.ts', { eager: true })

export const projects: Project[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order)


export const getProject = (id: string) => projects.find((p) => p.id === id)
