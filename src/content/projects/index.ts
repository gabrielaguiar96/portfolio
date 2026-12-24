import type { Project } from '../types'
import { evuli } from './evuli'
import { linea } from './linea'
import { moveupPeople } from './moveup-people'
import { souLeao } from './sou-leao'
import { xone } from './xone'

/** Order of the home page and of the "next project" links. */
export const projects: Project[] = [evuli, moveupPeople, souLeao, linea, xone]
export const bySlug = (slug: string): Project | undefined => projects.find(p => p.slug === slug)
