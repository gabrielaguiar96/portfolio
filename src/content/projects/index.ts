import type { Project, SecondaryProject } from '../types'
import { evuli } from './evuli'
import { linea } from './linea'
import { moveupPeople } from './moveup-people'
import { souLeao } from './sou-leao'
import { secondaryProjects } from './secondary'

export const featured: Project[] = [evuli, linea, moveupPeople, souLeao]
export const secondary: SecondaryProject[] = secondaryProjects
export const bySlug = (slug: string): Project | undefined => featured.find(p => p.slug === slug)
