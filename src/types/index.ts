export type ProjectStatus = 'Completed' | 'In development' | 'Experimental' | 'Academic'

export interface Project {
  slug: string
  title: string
  category: string
  status: ProjectStatus
  year: string
  summary: string
  problem: string
  solution: string
  technologies: string[]
  features: string[]
  challenges: string[]
  decisions: string[]
  limitations: string[]
  roadmap: string[]
  repository?: string
  liveUrl?: string
  architecture: string[]
  accent: 'emerald' | 'cyan' | 'amber'
}
