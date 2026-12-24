import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { about } from '../src/content/about'
import { bySlug, projects } from '../src/content/projects'
import { site } from '../src/content/site'

/** Text shape: same keys, same list sizes, no empty strings. Everything the visitor reads goes through here. */
function shape(value: unknown, path: string): string[] {
  if (Array.isArray(value)) return value.flatMap((x, i) => shape(x, `${path}[${i}]`))
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, x]) => shape(x, `${path}.${k}`))
  if (typeof value === 'string' && !value.trim()) throw new Error(`empty text at ${path}`)
  return [`${path}:${typeof value}`]
}
type Pair = { path: string; en: unknown; pt: unknown }
function pairs(value: unknown, path = ''): Pair[] {
  if (!value || typeof value !== 'object') return []
  if (!Array.isArray(value) && 'en' in value && 'pt' in value) return [{ path, en: value.en, pt: value.pt }]
  return Object.entries(value).flatMap(([k, x]) => pairs(x, `${path}.${k}`))
}
/** Texts that exist in one language only, on purpose. */
const onlyIn: Record<string, string[]> = { '.projects.4.page': ['.note'] }

describe('content', () => {
  it('has the five projects in order', () => {
    expect(projects.map(p => p.slug)).toEqual(['evuli', 'moveup-people', 'sou-leao', 'linea', 'xone'])
    expect(bySlug('linea')?.name).toBe('Linea')
    expect(bySlug('nope')).toBeUndefined()
  })
  it('says the same things in both languages', () => {
    const all = pairs({ projects, about, site })
    expect(all.length).toBeGreaterThan(30)
    for (const { path, en, pt } of all) {
      const skip = (s: string) => !(onlyIn[path] ?? []).some(k => s.startsWith(`${k}:`))
      expect(shape(en, '').filter(skip), path).toEqual(shape(pt, '').filter(skip))
    }
  })
  it('places the steps of every project on full rows', () => {
    for (const p of projects) {
      expect(p.columns.length, p.slug).toBe(p.page.en.steps.length)
      expect(p.columns.reduce((a, b) => a + b, 0) % 12, p.slug).toBe(0)
    }
  })
  it('gives every link a label', () => {
    for (const p of projects) {
      expect(p.page.en.links.length, p.slug).toBe(p.links.length)
      if (!p.links.length) expect(p.page.en.access, p.slug).toBeTruthy()
      if (p.code) expect(p.home.en.code, p.slug).toBeTruthy()
    }
  })
  it('writes the client name as By Evuli', () => {
    expect(JSON.stringify({ projects, about, site })).not.toMatch(/by-evuli/i)
  })
  it('does not claim the MoveUp systems are in use today', () => {
    const moveup = JSON.stringify([bySlug('moveup-people'), about])
    expect(moveup).not.toMatch(/in daily use|internal use|in use at|em uso/i)
  })
  it('describes xone as shared work', () => {
    const { pt, en } = bySlug('xone')!.page
    expect(pt.intro).toMatch(/dlundqvist.*ajudo a manter/)
    expect(en.intro).toMatch(/dlundqvist.*help maintain/)
  })
  it('credits the music and artwork in the Linea screens', () => {
    const { page, home } = bySlug('linea')!
    for (const l of ['en', 'pt'] as const) {
      expect(home[l].note).toMatch(/Josh Woodward.*CC&nbsp;BY&nbsp;4\.0/)
      expect(page[l].note).toMatch(/Josh Woodward.*CC&nbsp;BY&nbsp;4\.0.*Saboteurs.*Josh Woodward.*CC&nbsp;BY&nbsp;4\.0/)
    }
    for (const f of ['attached.mp4', 'attached.webm', 'attached-poster.jpg']) expect(existsSync(`public/media/linea/${f}`), f).toBe(true)
  })
  it('says the public Linea code is a rebuild, not the version the numbers describe', () => {
    const { home, page } = bySlug('linea')!
    expect(home.en.note).toMatch(/first version.*rebuild/)
    expect(home.pt.note).toMatch(/primeira versão.*reconstrução/)
    expect(page.en.now).toMatch(/rebuilding.*first version/)
    expect(page.pt.now).toMatch(/refazendo.*primeira versão/)
  })
  it('never ships forbidden sources', () => {
    expect(JSON.stringify({ projects, about, site })).not.toMatch(/\.wav|tmp-love|evuli-video-socios|bi-mvp|conta-azul|dofus|footlify/i)
  })
  it('says the screens with people show made-up or anonymized data', () => {
    expect(bySlug('evuli')!.page.pt.note).toMatch(/dados fictícios/)
    expect(bySlug('evuli')!.page.en.note).toMatch(/made-up data/)
    expect(bySlug('moveup-people')!.page.pt.note).toMatch(/anonimizados/)
    expect(bySlug('moveup-people')!.page.en.note).toMatch(/anonymized/)
  })
})
