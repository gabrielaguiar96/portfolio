import { beforeAll, describe, expect, it } from 'vitest'
import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

beforeAll(() => {
  execSync('bun x astro build', { stdio: 'pipe' })
}, 180_000)
const html = (p: string) => readFileSync(`dist/${p}`, 'utf8')
const slugs = ['evuli', 'linea', 'moveup-people', 'sou-leao']

describe('build output', () => {
  it('renders both languages with correct lang attr', () => {
    expect(html('en/index.html')).toMatch(/<html[^>]+lang="en"/)
    expect(html('pt/index.html')).toMatch(/<html[^>]+lang="pt-BR"/)
  })
  it('has all featured chapters, readable without JS', () => {
    const en = html('en/index.html')
    for (const s of slugs) expect(en).toContain(`id="work-${s}"`)
    expect(en).toMatch(/Let(&#39;|’|')s build something/)
    expect(html('pt/index.html')).toContain('Vamos construir algo')
  })
  it('metrics carry final value in markup', () => {
    expect(html('en/index.html')).toMatch(/data-to="644"[^>]*>644</)
  })
  it('contact links present', () => {
    const en = html('en/index.html')
    expect(en).toContain('mailto:gabrielaguiar96@gmail.com')
    expect(en).toContain('linkedin.com/in/gabriel-aguiar-fernandes')
    expect(en).toContain('https://wa.me/5585992118396')
    expect(en).toContain('https://github.com/gabrielaguiar96')
    expect(html('pt/index.html')).toContain('https://github.com/gabrielaguiar96')
  })
  it('hreflang alternates', () => {
    expect(html('en/index.html')).toMatch(/hreflang="pt-BR"[^>]+href="[^"]*\/pt\/"/)
  })
  it('root redirects by browser language with EN fallback', () => {
    expect(html('index.html')).toMatch(/navigator\.languages/)
    expect(html('index.html')).toMatch(/<meta http-equiv="refresh" content="0;url=\/en\/"/)
  })
  it('does not ship real-data screenshots for by-evuli', () => {
    expect(html('en/index.html')).not.toMatch(/screens\/evuli\/(?!lp-)/)
  })
  it('case pages exist for both languages with localized content', () => {
    for (const l of ['en', 'pt']) for (const s of slugs) expect(existsSync(`dist/${l}/work/${s}/index.html`), `${l}/${s}`).toBe(true)
    const pt = html('pt/work/moveup-people/index.html')
    expect(pt).toContain('O problema')
    expect(pt).toMatch(/<svg[^>]+role="img"/)
    expect(pt).toContain('dados anonimizados')
    expect(html('en/work/evuli/index.html')).toContain('https://byevuli.com.br')
    expect(html('en/work/sou-leao/index.html')).toContain('https://www.souleao.com.br')
  })
  it('bilingual 404 exists and is not indexed', () => {
    const nf = html('404.html')
    expect(nf).toContain('Page not found')
    expect(nf).toContain('Página não encontrada')
    expect(nf).toMatch(/name="robots" content="noindex"/)
  })
  it('sitemap lists both homes and all cases', () => {
    const xml = html('sitemap.xml')
    expect(xml.match(/<loc>/g)?.length).toBe(10)
    expect(xml).toContain('/pt/work/sou-leao/')
  })
  it('ships robots, favicon and social images', () => {
    expect(html('robots.txt')).toMatch(/Sitemap: .*\/sitemap\.xml/)
    for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'og-en.png', 'og-pt.png']) expect(existsSync(`dist/${f}`), f).toBe(true)
  })
  it('canonical, og and sitemap use the public domain (pages.dev only redirects)', () => {
    expect(html('pt/index.html')).toContain('<link rel="canonical" href="https://gabrielaguiar.app/pt/"')
    expect(html('en/work/linea/index.html')).toContain('content="https://gabrielaguiar.app/og-en.png?v=2"')
    expect(html('robots.txt')).toContain('Sitemap: https://gabrielaguiar.app/sitemap.xml')
    expect(html('sitemap.xml')).not.toContain('pages.dev')
  })
  it('uses view transitions between chapter logo and case', () => {
    expect(html('en/index.html')).toMatch(/data-astro-transition-scope/)
  })
})
