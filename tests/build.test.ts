import { beforeAll, describe, expect, it } from 'vitest'
import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { projects } from '../src/content/projects'

beforeAll(() => {
  execSync('bun x astro build', { stdio: 'pipe' })
}, 180_000)
const html = (p: string) => readFileSync(`dist/${p}`, 'utf8')
const langs = ['en', 'pt'] as const
const slugs = projects.map(p => p.slug)
const pages = langs.flatMap(l => [`${l}/index.html`, ...slugs.map(s => `${l}/work/${s}/index.html`)])
const escaped = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&#34;')

describe('build output', () => {
  it('renders both languages with the right lang attribute', () => {
    expect(html('en/index.html')).toMatch(/<html[^>]+lang="en"/)
    expect(html('pt/index.html')).toMatch(/<html[^>]+lang="pt-BR"/)
  })
  it('home shows every project and links to its page', () => {
    for (const l of langs) {
      const home = html(`${l}/index.html`)
      for (const p of projects) {
        expect(home).toContain(`id="work-${p.slug}"`)
        expect(home).toContain(`href="/${l}/work/${p.slug}/"`)
        expect(home).toContain(escaped(p.home[l].built))
      }
    }
  })
  it('project pages carry their full text without JavaScript', () => {
    for (const l of langs)
      for (const p of projects) {
        const page = html(`${l}/work/${p.slug}/index.html`)
        for (const step of p.page[l].steps) expect(page, `${l}/${p.slug}`).toContain(escaped(step.text))
        for (const link of p.links) expect(page).toContain(`href="${escaped(link.url)}"`)
        const next = slugs[(slugs.indexOf(p.slug) + 1) % slugs.length]
        expect(page).toMatch(new RegExp(`class="nx[^>]+href="/${l}/work/${next}/"`))
      }
  })
  it('every internal link and anchor exists', () => {
    for (const page of pages) {
      for (const [, url] of html(page).matchAll(/href="([^"]+)"/g)) {
        if (!/^[/#]/.test(url)) continue
        const [path, hash] = url.split('#')
        const file = !path ? page : path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1).split('?')[0]
        expect(existsSync(`dist/${file}`), `${page} → ${url}`).toBe(true)
        if (hash) expect(html(file), `${page} → ${url}`).toContain(`id="${hash}"`)
      }
    }
  })
  it('contact, CV and profile links are on the home page', () => {
    for (const l of langs) {
      const home = html(`${l}/index.html`)
      expect(home).toContain('mailto:gabrielaguiar96@gmail.com')
      expect(home).toContain('https://www.linkedin.com/in/gabriel-aguiar-fernandes')
      expect(home).toContain('https://github.com/gabrielaguiar96')
      expect(home).toContain('href="/cv/Gabriel-Aguiar-Fernandes-CV.pdf"')
    }
  })
  it('the language switch goes to the same page in the other language', () => {
    expect(html('pt/index.html')).toMatch(/class="lang"[^>]+href="\/en\/"/)
    expect(html('en/work/xone/index.html')).toMatch(/class="lang"[^>]+href="\/pt\/work\/xone\/"/)
  })
  it('hreflang, canonical and social tags use the public domain', () => {
    expect(html('en/index.html')).toMatch(/hreflang="pt-BR"[^>]+href="https:\/\/gabrielaguiar\.app\/pt\/"/)
    expect(html('pt/index.html')).toContain('<link rel="canonical" href="https://gabrielaguiar.app/pt/"')
    expect(html('en/work/linea/index.html')).toContain('content="https://gabrielaguiar.app/og-en.png?v=3"')
    expect(html('robots.txt')).toContain('Sitemap: https://gabrielaguiar.app/sitemap.xml')
    expect(html('sitemap.xml')).not.toContain('pages.dev')
  })
  it('root redirects by browser language with EN fallback', () => {
    expect(html('index.html')).toMatch(/navigator\.languages/)
    expect(html('index.html')).toMatch(/<meta http-equiv="refresh" content="0;url=\/en\/"/)
  })
  it('bilingual 404 exists and is not indexed', () => {
    const nf = html('404.html')
    expect(nf).toContain('Page not found')
    expect(nf).toContain('Página não encontrada')
    expect(nf).toMatch(/name="robots" content="noindex"/)
  })
  it('sitemap lists both homes and all projects', () => {
    const xml = html('sitemap.xml')
    expect(xml.match(/<loc>/g)?.length).toBe(pages.length)
    expect(xml).toContain('/pt/work/xone/')
  })
  it('ships favicon and social images', () => {
    for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'og-en.png', 'og-pt.png']) expect(existsSync(`dist/${f}`), f).toBe(true)
  })
})
