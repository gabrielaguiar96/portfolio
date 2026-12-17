import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { featured, secondary, bySlug } from '../src/content/projects'
import { site } from '../src/content/site'

type Any = unknown
function localizedLeaves(v: Any, path = ''): [string, Any, Any][] {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    const o = v as Record<string, Any>
    if ('en' in o && 'pt' in o && Object.keys(o).length === 2) return [[path, o.en, o.pt]]
    return Object.entries(o).flatMap(([k, x]) => localizedLeaves(x, `${path}.${k}`))
  }
  if (Array.isArray(v)) return v.flatMap((x, i) => localizedLeaves(x, `${path}[${i}]`))
  return []
}
const nonEmpty = (x: Any): boolean =>
  Array.isArray(x) ? x.length > 0 && x.every(nonEmpty) : typeof x === 'string' ? x.trim().length > 0 : x != null

describe('content', () => {
  it('has the four featured projects in order', () => {
    expect(featured.map(p => p.slug)).toEqual(['evuli', 'linea', 'moveup-people', 'sou-leao'])
  })
  it('every localized field is filled in both languages with matching shape', () => {
    const leaves = localizedLeaves({ featured, secondary, site })
    expect(leaves.length).toBeGreaterThan(50)
    for (const [path, en, pt] of leaves) {
      expect(nonEmpty(en), `${path}.en`).toBe(true)
      expect(nonEmpty(pt), `${path}.pt`).toBe(true)
      if (Array.isArray(en)) expect((pt as Any[]).length, `${path} length`).toBe(en.length)
    }
  })
  it('slugs are unique and resolvable', () => {
    const all = [...featured, ...secondary].map(p => p.slug)
    expect(new Set(all).size).toBe(all.length)
    expect(bySlug('linea')?.name).toBe('Linea')
    expect(bySlug('nope')).toBeUndefined()
  })
  it('featured projects have 3-4 highlights and metrics, valid palette', () => {
    for (const p of featured) {
      expect(p.highlights.en.length).toBeGreaterThanOrEqual(3)
      expect(p.highlights.en.length).toBeLessThanOrEqual(4)
      expect(p.metrics.length).toBeGreaterThanOrEqual(3)
      expect(p.palette.accent).toMatch(/^#[0-9a-f]{6}$/i)
      expect(p.palette.bg).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })
  it('logos exist in public/', () => {
    for (const p of featured) expect(existsSync(`public${p.logo}`), p.logo).toBe(true)
  })
  it('mentions commits only in the hero', () => {
    const json = JSON.stringify({ featured, secondary, about: site.about, timeline: site.timeline })
    expect(json.toLowerCase()).not.toMatch(/commits/)
    expect(JSON.stringify(site.hero).toLowerCase()).toMatch(/commits/)
  })
  it('never ships forbidden sources', () => {
    const json = JSON.stringify({ featured, secondary })
    expect(json).not.toMatch(/\.wav|tmp-love|evuli-video-socios|bi-mvp|conta-azul|dofus|footlify/i)
    // by-evuli visuals come only from its public landing page (byevuli.com.br), never from the logged-in app.
    expect(bySlug('evuli')?.screens.length).toBeGreaterThan(0)
    expect(bySlug('evuli')?.screens.every(s => s.src.startsWith('evuli/lp-'))).toBe(true)
    expect(bySlug('evuli')?.cta?.url).toBe('https://byevuli.com.br')
    // The closed beta is being wound down. The public repo is a rebuild, not the code shown in the case: the label must say so.
    expect(bySlug('linea')?.status).toBe('open')
    expect(bySlug('linea')?.role.en).toMatch(/first version/i)
    expect(bySlug('linea')?.cta?.url).toBe('https://github.com/gabrielaguiar96/linea')
    expect(bySlug('linea')?.cta?.label.en).toMatch(/rebuild/i)
    expect(bySlug('linea')?.cta?.label.pt).toMatch(/reconstrução/i)
    expect(featured.some(p => p.comingSoon)).toBe(false)
  })
})

describe('linea v6 screens', () => {
  it('uses localized app captures with CC BY credit', () => {
    const linea = bySlug('linea')!
    expect(linea.screens.map(s => s.src)).toEqual(['linea/mode-col', 'linea/instrumental', 'linea/queue', 'linea/search'])
    expect(linea.screens.every(s => s.localized)).toBe(true)
    for (const s of linea.screens) for (const l of ['en', 'pt']) expect(existsSync(`src/assets/screens/${s.src}-${l}.webp`), `${s.src}-${l}`).toBe(true)
    expect(linea.credit?.en).toMatch(/Josh Woodward.*CC BY 4\.0/)
    expect(linea.credit?.pt).toMatch(/Josh Woodward.*CC BY 4\.0/)
  })
})

describe('linea overlay video', () => {
  it('ships the attached-mode recording with its CC BY credit', () => {
    const v = bySlug('linea')!.video!
    for (const f of [v.mp4, v.webm, v.poster]) expect(existsSync(`public${f}`), f).toBe(true)
    expect(v.credit.en).toMatch(/Saboteurs.*Josh Woodward.*CC BY 4\.0/)
    expect(v.credit.pt).toMatch(/Saboteurs.*Josh Woodward.*CC BY 4\.0/)
  })
})
