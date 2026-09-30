# Portfolio Pessoal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site estático, cinemático e bilíngue (EN/PT) que apresenta Gabriel Aguiar Fernandes como AI Builder com base em People Ops, com 4 projetos em destaque, faixa de projetos secundários, trajetória e contato, publicado na Cloudflare.

**Architecture:** Astro (output estático) gera `/en/...` e `/pt/...` a partir de um arquivo de conteúdo tipado por projeto (`{ en, pt }` lado a lado). O HTML é completo e legível sem JS; uma cena Three.js (partículas que se transformam por capítulo) e a coreografia GSAP ScrollTrigger + Lenis carregam depois do primeiro paint, atrás de um gate de capacidade com fallback estático.

**Tech Stack:** Astro 5, TypeScript, Bun 1.4 (package manager), Three.js, GSAP + ScrollTrigger, Lenis, Vitest, `@fontsource-variable/*`, Wrangler 4 (Cloudflare Workers static assets).

**Spec:** `docs/superpowers/specs/2026-09-30-portfolio-design.md`

## Global Constraints

- Idiomas: EN padrão, PT; todo texto visível vem de `src/content/*` com `{ en, pt }` — nenhum texto hard-coded em componentes além de marcas/nomes próprios.
- Posicionamento: "AI Builder com base em People Ops"; "construindo com IA desde o início de 2026".
- MoveUp Media: "mar/2025 – set/2026" (EN: "Mar 2025 – Sep 2026").
- "Milhares de commits" aparece uma única vez (hero). Métricas de projeto usam os números da spec §2.
- Contato visível: `gabrielaguiar96@gmail.com` e `https://www.linkedin.com/in/gabriel-aguiar-fernandes`.
- URLs das LPs de Linea e by-evuli: `null` até Gabriel enviar; com `null` o CTA vira badge "Landing page em breve / Landing page soon".
- Proibido usar: `.wav`/`.tmp-*.jpg` do repo Linea, `evuli-video-socios/out/*`, qualquer print de by-evuli, arquivos de bi-mvp/conta-azul/Dofus/Footlify.
- Performance: LCP < 2,5 s, CLS < 0,1, Lighthouse mobile performance ≥ 90.
- Fallback estático para `prefers-reduced-motion`, sem WebGL, `hardwareConcurrency <= 4` ou `deviceMemory <= 4`.
- Canvas: DPR máx. 2; render loop pausa com aba oculta ou hero fora da tela.
- Contraste AA; navegação por teclado com foco visível.
- Testes/typecheck neste Mac: prefixar `on-pc` (ex.: `on-pc bunx vitest run`). Dev server roda local.

## Review Focus

1. **Idioma incompleto** — um campo PT ou EN vazio deve quebrar o teste de conteúdo, não renderizar vazio. (Task 2)
2. **Sem JS / WebGL indisponível** — a página inteira deve continuar legível e navegável; o hero mostra o pôster estático. (Tasks 4, 5)
3. **Movimento reduzido** — nenhum pin/scrub/parallax; seções empilham normalmente; contadores mostram o valor final. (Task 6)
4. **Mobile 375 px** — sem scroll horizontal, mockups cabem, nav utilizável. (Task 9)
5. **Rota inexistente / idioma inválido** (`/de/`, `/en/work/xyz`) — 404 bilíngue, não página em branco. (Tasks 7, 8)

---

## File Structure

```
astro.config.mjs            config estática + i18n
wrangler.jsonc              deploy de assets
src/
  i18n.ts                   Lang, LANGS, t(), altLang(), path helpers
  content/
    types.ts                Localized<T>, Project, Metric, Status
    site.ts                 hero, about, timeline, contato, labels UI
    projects/
      evuli.ts linea.ts moveup-people.ts sou-leao.ts
      secondary.ts          MoveUp League, Arcade, RadarVaga, grid-blast, Cookie Alerta
      index.ts              featured[], secondary[], bySlug()
  layouts/Base.astro        <html lang>, meta/OG, fonts, tokens, skip link
  components/
    Nav.astro LangSwitch.astro
    Hero.astro HeroPoster.astro
    Chapter.astro Metrics.astro StackChips.astro StatusBadge.astro Mockup.astro
    AlsoBuilt.astro About.astro Timeline.astro Contact.astro Footer.astro
    ArchDiagram.astro
  scripts/
    capability.ts           decide 'full' | 'lite'
    scene/
      shapes.ts             geradores puros de nuvens de pontos por capítulo
      scene.ts              Three.js: partículas, morph, cor, pausa
    motion.ts               Lenis + ScrollTrigger: pin, cor de fundo, contadores, parallax
    boot.ts                 carrega scene/motion após idle se capability === 'full'
  styles/tokens.css global.css
  pages/
    index.astro             redireciona por navigator.language (fallback EN)
    [lang]/index.astro
    [lang]/work/[slug].astro
    404.astro
public/brand/<slug>/...     logos copiados
src/assets/screens/...      prints (processados pelo astro:assets → avif/webp)
tests/
  i18n.test.ts content.test.ts capability.test.ts shapes.test.ts build.test.ts
```

---

### Task 1: Scaffold Astro, tokens e i18n

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `src/i18n.ts`, `src/styles/tokens.css`, `src/styles/global.css`
- Test: `tests/i18n.test.ts`

**Interfaces:**
- Produces: `type Lang = 'en' | 'pt'`, `LANGS: readonly Lang[]`, `isLang(x: string): x is Lang`, `t<T>(v: { en: T; pt: T }, lang: Lang): T`, `altLang(lang: Lang): Lang`, `href(lang: Lang, path?: string): string`, `pickLang(navLanguages: readonly string[]): Lang`

- [ ] **Step 1: Scaffold**

```bash
cd "/Users/gabriel/Documents/Portfolio Pessoal"
bun create astro@latest . --template minimal --typescript strict --no-git --install --yes
bun add three gsap lenis @fontsource-variable/inter @fontsource-variable/space-grotesk
bun add -d vitest @types/three wrangler
```

`.gitignore` adiciona: `node_modules/`, `dist/`, `.astro/`, `.wrangler/`, `.claude/`.

`astro.config.mjs`:
```js
import { defineConfig } from 'astro/config'
export default defineConfig({
  site: 'https://gabriel-aguiar.workers.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: true },
})
```

`vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config'
export default defineConfig({ test: { include: ['tests/**/*.test.ts'], environment: 'node' } })
```

`package.json` scripts: `"dev": "astro dev"`, `"build": "astro build"`, `"check": "astro check"`, `"test": "vitest run"`, `"deploy": "astro build && wrangler deploy"`.

- [ ] **Step 2: Write the failing test** — `tests/i18n.test.ts`

```ts
import { describe, expect, it } from 'vitest'
import { altLang, href, isLang, pickLang, t } from '../src/i18n'

describe('i18n', () => {
  it('validates langs', () => {
    expect(isLang('en')).toBe(true)
    expect(isLang('pt')).toBe(true)
    expect(isLang('de')).toBe(false)
  })
  it('picks localized value', () => {
    expect(t({ en: 'Hi', pt: 'Oi' }, 'pt')).toBe('Oi')
  })
  it('swaps lang', () => {
    expect(altLang('en')).toBe('pt')
    expect(altLang('pt')).toBe('en')
  })
  it('builds paths with trailing slash', () => {
    expect(href('en')).toBe('/en/')
    expect(href('pt', 'work/linea')).toBe('/pt/work/linea/')
    expect(href('pt', '/work/linea/')).toBe('/pt/work/linea/')
  })
  it('picks browser language with EN fallback', () => {
    expect(pickLang(['pt-BR', 'en-US'])).toBe('pt')
    expect(pickLang(['fr-FR'])).toBe('en')
    expect(pickLang([])).toBe('en')
  })
})
```

- [ ] **Step 3: Run it — expect FAIL** (`Cannot find module '../src/i18n'`)

Run: `on-pc bunx vitest run tests/i18n.test.ts`

- [ ] **Step 4: Implement** — `src/i18n.ts`

```ts
export const LANGS = ['en', 'pt'] as const
export type Lang = (typeof LANGS)[number]
export type Localized<T = string> = { en: T; pt: T }

export const isLang = (x: string): x is Lang => (LANGS as readonly string[]).includes(x)
export const t = <T>(v: Localized<T>, lang: Lang): T => v[lang]
export const altLang = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en')
export function href(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `/${lang}/${clean}/` : `/${lang}/`
}
export function pickLang(navLanguages: readonly string[]): Lang {
  for (const l of navLanguages) {
    const base = l.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}
```

- [ ] **Step 5: Tokens** — `src/styles/tokens.css`

```css
:root {
  --bg: #07080c; --bg-2: #0e1017; --fg: #f4f6fb; --fg-2: #a9b0c2; --line: rgb(255 255 255 / .08);
  --accent: #7c8cff; --chapter: var(--accent);
  --font-display: 'Space Grotesk Variable', system-ui, sans-serif;
  --font-body: 'Inter Variable', system-ui, sans-serif;
  --step--1: clamp(.83rem, .8rem + .15vw, .94rem);
  --step-0: clamp(1rem, .95rem + .25vw, 1.13rem);
  --step-2: clamp(1.6rem, 1.3rem + 1.4vw, 2.4rem);
  --step-4: clamp(2.6rem, 1.8rem + 4vw, 5.2rem);
  --step-6: clamp(3.4rem, 2rem + 8vw, 9.5rem);
  --gutter: clamp(16px, 4vw, 56px); --radius: 18px; --ease: cubic-bezier(.2,.7,.1,1);
  color-scheme: dark;
}
```

`src/styles/global.css`: reset mínimo, `body { background: var(--bg); color: var(--fg); font: var(--step-0)/1.6 var(--font-body); overflow-x: clip }`, `:focus-visible { outline: 2px solid var(--chapter); outline-offset: 3px }`, `.skip-link`, `.visually-hidden`, `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important } }`.

- [ ] **Step 6: Run test — expect PASS**, then `bun run build` succeeds.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: scaffold Astro, tokens e i18n"
```

---

### Task 2: Modelo de conteúdo e textos

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/content/projects/{evuli,linea,moveup-people,sou-leao,secondary,index}.ts`
- Test: `tests/content.test.ts`

**Interfaces:**
- Consumes: `Localized`, `Lang` de `src/i18n.ts`
- Produces:

```ts
// src/content/types.ts
import type { Localized } from '../i18n'
export type Status = 'live' | 'internal' | 'beta' | 'prototype'
export type Metric = { value: number; suffix?: string; label: Localized }
export type SceneShape = 'network' | 'waves' | 'orgchart' | 'pitch'
export type Palette = { bg: string; accent: string; accent2?: string }
export type Link = { label: Localized; url: string }
export type Project = {
  slug: string
  name: string
  logo: string                 // caminho em /public
  logoDark?: string
  status: Status
  period: Localized
  role: Localized
  pitch: Localized             // 1 frase
  summary: Localized           // 2–3 frases
  problem: Localized
  solution: Localized
  highlights: Localized<string[]>   // 3–4 itens, mesma quantidade em en/pt
  metrics: Metric[]            // 3–4
  stack: string[]
  integrations?: string[]
  palette: Palette
  shape: SceneShape
  cta: Link | null             // null => badge "em breve"/sem link
  screens: { src: string; alt: Localized }[]   // chaves de src/assets/screens
  arch: { nodes: { id: string; label: string; x: number; y: number }[]; edges: [string, string][] }
}
export type SecondaryProject = {
  slug: string; name: string; status: Status; pitch: Localized; stack: string[]; url?: string; accent: string
}
```

`src/content/projects/index.ts` exporta `featured: Project[]` (ordem: evuli, linea, moveup-people, sou-leao), `secondary: SecondaryProject[]`, `bySlug(slug: string): Project | undefined`.

`src/content/site.ts` exporta `site` com: `name`, `email`, `linkedin`, `hero: { eyebrow, title, subtitle, stats: Metric[] }`, `about: { title, body: Localized<string[]> }`, `timeline: { years: Localized; org: string; role: Localized; note?: Localized }[]`, `contact: { title, body, emailLabel, linkedinLabel }`, `ui: { work, about, contact, viewCase, visit, comingSoon, status: Record<Status, Localized>, stack, highlights, architecture, alsoBuilt, back, notFound }`.

- [ ] **Step 1: Write the failing test** — `tests/content.test.ts`

```ts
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
    for (const [path, en, pt] of localizedLeaves({ featured, secondary, site })) {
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
    }
  })
  it('logos exist in public/', () => {
    for (const p of featured) expect(existsSync(`public${p.logo}`), p.logo).toBe(true)
  })
  it('mentions "thousands of commits" exactly once, only in hero', () => {
    const json = JSON.stringify({ featured, secondary, about: site.about, timeline: site.timeline })
    expect(json.toLowerCase()).not.toMatch(/commits/)
    expect(JSON.stringify(site.hero).toLowerCase()).toMatch(/commits/)
  })
  it('never ships forbidden sources', () => {
    const json = JSON.stringify({ featured, secondary })
    expect(json).not.toMatch(/\.wav|tmp-love|evuli-video-socios|bi-mvp|conta-azul|dofus|footlify/i)
    expect(bySlug('evuli')?.screens).toEqual([])
  })
})
```

- [ ] **Step 2: Run it — expect FAIL** (módulos inexistentes). `on-pc bunx vitest run tests/content.test.ts`

- [ ] **Step 3: Copiar logos** (só os listados)

```bash
mkdir -p public/brand/{evuli,linea,moveup,sou-leao,league}
cp ~/Documents/by-evuli/public/{evuli-logo.png,evuli-logo-dark.png,evuli-mark.png} public/brand/evuli/
cp ~/Documents/lyric-overlay-plus-master/docs/assets/brand/{linea-symbol.svg,linea-logo-lockup.svg,linea-logo-lockup-dark.svg,linea-app-icon.svg} public/brand/linea/
cp ~/Documents/atsproject/public/{logo.png,logo-temp.svg} public/brand/moveup/
cp ~/Documents/sou-leao/public/{sou-leao-wordmark.svg,sou-leao-emblem.png} public/brand/sou-leao/
cp ~/Documents/moveup-league/public/brand/{logo-moveup-league-on-dark.svg,logo-moveup-mark.svg} public/brand/league/
```

- [ ] **Step 4: Escrever o conteúdo.** Fonte dos fatos: spec §2 e o inventário (seção "Projects"). Regras de texto: frases curtas, verbos de ação, zero jargão de marketing vazio; PT com acentuação completa. Conteúdo mínimo por projeto:

`evuli.ts` — status `live`; period `{ en: '2026 — now', pt: '2026 — hoje' }`; role `{ en: 'Solo builder · client project', pt: 'Construção solo · projeto de cliente' }`; pitch EN: "The operating system for a network of licensed healthcare clinics." / PT: "O sistema operacional de uma rede de clínicas licenciadas."; metrics: `{370,'+', SQL migrations}`, `{316,'', web routes}`, `{8,'', server domains}`, `{14,'', active licensees}`; highlights (EN/PT): (1) isolamento multi-tenant no banco — cada request roda como papel sem privilégio com `SET ROLE` e falha fechado; (2) financeiro integrado: Asaas, Pix/boleto, NFS-e, Conta Azul; (3) WhatsApp + Instagram + CRM + recrutamento com vagas públicas em um só produto; (4) deploy blue/green sem downtime, backup criptografado no R2 com drills de restore. stack: `['Bun','Elysia','React 19','TanStack','PostgreSQL 17','Drizzle','Effect','Supabase','Ant Design','Tailwind','Docker','Caddy']`; integrations `['Asaas','WhatsApp','Instagram','Conta Azul','NFS-e','OpenAI','Anthropic']`; palette `{ bg: '#06112b', accent: '#155ce4', accent2: '#5aa2ff' }`; shape `network`; cta `null`; screens `[]`; arch nodes: Web (React) → API (Elysia) → Postgres (RLS) ; API → Asaas, WhatsApp, IA ; Caddy blue/green → API; Backups → R2.

`linea.ts` — status `beta`; period `2026`; role `{ en: 'Solo builder · own product', pt: 'Construção solo · produto próprio' }`; pitch EN: "A native media companion that shows synced lyrics over whatever you're playing." / PT: "Um companheiro de mídia nativo que mostra letras sincronizadas sobre o que você estiver ouvindo."; metrics `{67,'k', lines of Rust}`, `{2,'', native hosts (macOS, Windows)}`, `{5,'', lyric sources}`, `{0,'', cloud calls for speech (on-device)}`; highlights: hosts nativos por plataforma (Swift/AppKit e Win32 + DirectComposition); reconhecimento de fala on-device em Apple Silicon (MLX) para timestamps por palavra; pipeline de calibração de sincronia com benchmark de ASR; infraestrutura de beta (controle de expiração/atualização, matriz de QA automatizada). stack `['Rust','Tauri','Swift','AppKit','Win32','DirectComposition','Svelte','MLX','Bun']`; palette `{ bg: '#0F1115', accent: '#5B7CFA', accent2: '#D9E0EA' }`; shape `waves`; cta `null` (LP em breve); screens `[]` (usa brand pack em Mockup); arch: Player (browser/Apple Music) → Media bridge → Rust core → Lyrics sources ; Rust core → On-device ASR ; Rust core → Overlay (Swift | DirectComposition).

`moveup-people.ts` — status `internal`; period `{ en: 'Mar 2025 — Sep 2026', pt: 'mar/2025 — set/2026' }`; role `{ en: 'People Ops who built the platform', pt: 'People Ops que construiu a plataforma' }`; pitch EN: "A full People platform — from hiring to offboarding — built by the HR person who used it every day." / PT: "Uma plataforma de People completa — da contratação ao desligamento — construída por quem é de RH e usava todo dia."; metrics `{105,'', pages}`, `{644,'', API routes}`, `{324,'', migrations}`, `{12,'+', HR modules}`; highlights: ATS completo com score de candidatos por IA, scorecards e indicações; onboarding com buddies, performance, compensation, workforce planning, time off; integrações Slack, Google, DocuSign, LinkedIn; trilhos de segurança: env de teste separado, migrations de produção com gate, gitleaks, lint de SQL. stack `['Next.js','React','TypeScript','Chakra UI','Supabase','Vitest','Playwright','Docker','GitHub Actions']`; palette `{ bg: '#1a0612', accent: '#c81e6a', accent2: '#ff6fa8' }`; shape `orgchart`; cta `null`; screens: `dark-home`, `dark-analytics`, `dark-people`, `dark-onboarding`, `dark-compensation` com alt descritivo EN/PT (ex.: "People dashboard with probation, time off and hiring panels (anonymized data)"); arch: Web (Next.js) → Supabase (RLS) ; Web → Slack, DocuSign, Google, IA ; Cron → Web.

`sou-leao.ts` — status `live`; period `2026`; role `{ en: 'Founder & builder', pt: 'Fundador e construtor' }`; pitch EN: "An AI-run newsroom for Fortaleza Esporte Clube fans — news, live matches and stats." / PT: "Uma redação movida a IA para a torcida do Fortaleza — notícias, jogos ao vivo e estatísticas."; metrics `{14,'', scheduled jobs}`, `{1,' min', live match refresh}`, `{24,'', pages}`, `{22,'', API routes}`; highlights: pipeline editorial autônomo (descobre → escreve → checa fatos → publica); validadores que barram afirmações falsas sobre escalação e jogos; artigos de jogo ao vivo atualizados a cada minuto; SEO de portal de notícias (news sitemap, RSS, hubs de tema). stack `['Next.js 16','React 19','Chakra UI','ECharts','Supabase','OpenRouter','Playwright','Cloudflare']`; palette `{ bg: '#071d49', accent: '#d71920', accent2: '#f7d36b' }`; shape `pitch`; cta `{ label: { en: 'Visit souleao.com.br', pt: 'Visitar souleao.com.br' }, url: 'https://www.souleao.com.br' }`; screens: `sou-leao/home`, `sou-leao/article` (capturados na Task 3); arch: Crons → Discover → Generate (LLM) → Fact-check → Supabase → Next.js ; Live data (ESPN/Sofascore) → Live match.

`secondary.ts` — MoveUp League (`internal`, "Company engagement run like a sports league — seasons, drafts, weekly leaderboards, Slack bot.", Bun/Elysia/Drizzle/Slack, `#ffb020`); MoveUp Arcade (`internal`, "Sports mini-games embedded in news sites to create measurable attention.", Svelte 5/Vite/WordPress, `#22c55e`); RadarVaga (`prototype`, "Glassdoor for hiring processes: candidates rate how companies treat applicants.", Astro/Hono/Cloudflare D1, url `https://radarvaga.gabrielaguiar96.workers.dev`, `#14b8a6`); grid-blast (`prototype`, "Bomberman-style battle royale.", Godot 4, `#f97316`); Cookie Alerta (`prototype`, "AI-made brand and landing page for a Fortaleza cookie shop.", HTML/CSS, `#e879f9`). Cada pitch com versão PT.

`site.ts` — hero eyebrow EN "AI Builder · People Ops background" / PT "AI Builder · vindo de People Ops"; title EN "I build the software people actually use." / PT "Eu construo o software que as pessoas realmente usam."; subtitle EN "HR and psychology background. Since early 2026 I ship production products with AI — platforms with payments, native apps, autonomous newsrooms." / PT equivalente; stats: `{4,'', live products}`, `{1000,'s', commits}` rotulado EN "thousands of commits" / PT "milhares de commits" (render como "1000s"/"milhares" — ver Metrics), `{20,'+', integrations}`; about body 3 parágrafos (psicologia → RH que escala empresas 30→200+ → começou a construir com IA no início de 2026 porque as ferramentas não resolviam); timeline (fonte `~/Documents/job-hunting/cv-en.md`): UNIFOR Psicologia + MBA; CNA/Oowlish; Odds Scanner HR Manager 2021–24; Diageo Talent Engagement 2024–25; MoveUp Media People Ops mar/2025–set/2026; AI Builder 2026–; contact title EN "Let's build something." / PT "Vamos construir algo.".

`index.ts`:
```ts
import type { Project, SecondaryProject } from '../types'
import { evuli } from './evuli'; import { linea } from './linea'
import { moveupPeople } from './moveup-people'; import { souLeao } from './sou-leao'
import { secondaryProjects } from './secondary'
export const featured: Project[] = [evuli, linea, moveupPeople, souLeao]
export const secondary: SecondaryProject[] = secondaryProjects
export const bySlug = (slug: string) => featured.find(p => p.slug === slug)
```

- [ ] **Step 5: Run test — expect PASS.** Ajustar texto até passar (nunca relaxar o teste).

- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat: conteúdo bilíngue tipado dos projetos"`

---

### Task 3: Prints e imagens

**Files:**
- Create: `src/assets/screens/moveup-people/*.png` (copiados de `assets/screens/moveup-people/dark-*.png`), `src/assets/screens/sou-leao/{home,article}.png`, `src/assets/og/*.png`
- Create: `scripts/capture-sou-leao.mjs`

- [ ] **Step 1:** `mkdir -p src/assets/screens/{moveup-people,sou-leao} && cp assets/screens/moveup-people/dark-*.png src/assets/screens/moveup-people/`
- [ ] **Step 2:** `scripts/capture-sou-leao.mjs` com Playwright (reusar `~/Documents/atsproject/node_modules/playwright` via import absoluto), viewport 1440×900 @2x, captura `https://www.souleao.com.br/` e a primeira notícia da home (`a[href*="/noticias/"]`), aguardando `networkidle`, aceitando nada (sem clicar em banners de consentimento — se houver, esconder via CSS `[class*=cookie],[id*=consent]{display:none!important}`).
- [ ] **Step 3:** Rodar e abrir as imagens para conferir (sem dados pessoais; é site público).
- [ ] **Step 4: Commit** — `git add -A && git commit -m "assets: prints para capítulos"`

---

### Task 4: Layout e seções estáticas da home

**Files:**
- Create: `src/layouts/Base.astro`, `src/components/{Nav,LangSwitch,Hero,HeroPoster,Chapter,Metrics,StackChips,StatusBadge,Mockup,AlsoBuilt,About,Timeline,Contact,Footer}.astro`, `src/pages/index.astro`, `src/pages/[lang]/index.astro`
- Test: `tests/build.test.ts`

**Interfaces:**
- Consumes: `Lang`, `t`, `href`, `altLang`, `pickLang` (Task 1); `featured`, `secondary`, `site`, tipos (Task 2)
- Produces: marcação que Tasks 5–6 animam, com estes hooks estáveis:
  - `<canvas id="scene" aria-hidden="true">` dentro de `.hero` (Hero.astro), sobre `<HeroPoster>` (SVG/gradiente estático).
  - Cada capítulo: `<section class="chapter" data-slug data-shape data-bg data-accent data-accent2 id="work-<slug>">`.
  - Métricas: `<span class="metric-value" data-to="370" data-suffix="+">370+</span>` (valor final já no HTML).
  - Mockup: `<figure class="mockup" data-depth="0.15">`.
  - `<html data-motion="lite">` padrão; Task 5 troca para `full`.

- [ ] **Step 1: Write the failing test** — `tests/build.test.ts` (roda sobre `dist/`)

```ts
import { describe, expect, it, beforeAll } from 'vitest'
import { execSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'

beforeAll(() => { execSync('bunx astro build', { stdio: 'inherit' }) }, 180_000)
const html = (p: string) => readFileSync(`dist/${p}`, 'utf8')

describe('build output', () => {
  it('renders both languages with correct lang attr', () => {
    expect(html('en/index.html')).toMatch(/<html[^>]+lang="en"/)
    expect(html('pt/index.html')).toMatch(/<html[^>]+lang="pt-BR"/)
  })
  it('has all featured chapters, readable without JS', () => {
    const en = html('en/index.html')
    for (const s of ['evuli', 'linea', 'moveup-people', 'sou-leao']) expect(en).toContain(`id="work-${s}"`)
    expect(en).toContain('Let&#39;s build something')
    expect(html('pt/index.html')).toContain('Vamos construir algo')
  })
  it('metrics carry final value in markup', () => {
    expect(html('en/index.html')).toMatch(/data-to="644"[^>]*>644/)
  })
  it('contact links present', () => {
    const en = html('en/index.html')
    expect(en).toContain('mailto:gabrielaguiar96@gmail.com')
    expect(en).toContain('linkedin.com/in/gabriel-aguiar-fernandes')
  })
  it('hreflang alternates', () => {
    expect(html('en/index.html')).toMatch(/hreflang="pt-BR"[^>]+href="[^"]*\/pt\/"/)
  })
  it('root redirects', () => {
    expect(html('index.html')).toMatch(/navigator\.languages/)
    expect(html('index.html')).toMatch(/<meta http-equiv="refresh" content="0;url=\/en\/"/)
  })
  it('case pages and 404 exist', () => {
    for (const l of ['en', 'pt']) for (const s of ['evuli', 'linea', 'moveup-people', 'sou-leao'])
      expect(existsSync(`dist/${l}/work/${s}/index.html`), `${l}/${s}`).toBe(true)
    expect(existsSync('dist/404.html')).toBe(true)
  })
})
```

(Os dois últimos `it` passam só após Tasks 7–8; marcar `it.todo` agora e trocar para `it` nessas tasks.)

- [ ] **Step 2: Run — expect FAIL.** `on-pc bunx vitest run tests/build.test.ts`

- [ ] **Step 3: Implementar**
  - `Base.astro` props `{ lang: Lang; title: string; description: string; path: string }`: `<html lang={lang === 'pt' ? 'pt-BR' : 'en'} data-motion="lite">`, meta description, OG/Twitter, `<link rel="alternate" hreflang>` para en/pt/x-default, import de fontes `@fontsource-variable/inter` e `space-grotesk`, `tokens.css`, `global.css`, skip link, `<slot/>`.
  - `pages/[lang]/index.astro`: `getStaticPaths` → `LANGS.map(lang => ({ params: { lang } }))`; compõe Nav, Hero, capítulos (`featured.map`), AlsoBuilt, About (+Timeline), Contact, Footer.
  - `pages/index.astro`: página mínima com `<meta http-equiv="refresh" content="0;url=/en/">` e script inline `location.replace('/' + pickLang(navigator.languages) + '/')` (função inline duplicada do `pickLang`, 5 linhas) + links para /en/ e /pt/.
  - `Chapter.astro`: grid 12 colunas desktop / pilha no mobile; esquerda: StatusBadge, logo, `h2` nome, pitch em `--step-4`, Metrics, StackChips, CTA (`cta` → link externo `rel="noopener"`; `null` → badge `ui.comingSoon` para evuli/linea; moveup-people → link "Ver case" para a página interna; todos têm "Ver case"); direita: `Mockup`.
  - `Mockup.astro`: se `screens.length`, `<Picture>` do `astro:assets` (formats avif/webp, widths [640, 1024, 1600], `sizes="(min-width: 900px) 55vw, 92vw"`, primeira `loading="eager"` só no hero — capítulos `lazy`), moldura de janela com barra e sombra colorida `--chapter`; se vazio, composição com o logo/brand pack (Linea: `linea-logo-lockup-dark.svg` + barras de letra animáveis em CSS; Evuli: `evuli-mark.png` sobre grade de nós SVG).
  - `Metrics.astro`: `<dl>` com `metric-value` como acima; stat `1000,'s'` do hero renderiza `t(label)` ("thousands of commits"/"milhares de commits") sem número.
  - `AlsoBuilt.astro`: cards com borda na cor `accent`, status, pitch, stack, link se `url`.
  - Estilo: capítulos `min-height: 100svh`, `background: var(--chapter-bg)` via `style={`--chapter:${accent};--chapter-bg:${bg}`}`, tipografia display gigante, grão sutil (SVG noise em `::before`, opacity .06).

- [ ] **Step 4: Run test — expect PASS** (menos os `todo`).
- [ ] **Step 5:** `bun run dev`, abrir `/en/` e `/pt/` no browser pane com JS desabilitado mentalmente: tudo deve ser legível. Screenshot desktop e 375 px.
- [ ] **Step 6: Commit** — `git commit -am "feat: home estática bilíngue"` (com `git add -A`).

---

### Task 5: Gate de capacidade e cena WebGL do hero

**Files:**
- Create: `src/scripts/capability.ts`, `src/scripts/scene/shapes.ts`, `src/scripts/scene/scene.ts`, `src/scripts/boot.ts`
- Modify: `src/layouts/Base.astro` (inclui `<script>` de boot)
- Test: `tests/capability.test.ts`, `tests/shapes.test.ts`

**Interfaces:**
- Produces:
  - `type Env = { reducedMotion: boolean; webgl: boolean; cores?: number; memory?: number; saveData?: boolean }`
  - `decideMotion(env: Env): 'full' | 'lite'`
  - `readEnv(): Env` (browser-only)
  - `SHAPES: Record<SceneShape | 'hero', (n: number, seed?: number) => Float32Array>` — `n` pontos xyz em [-1,1]³
  - `createScene(canvas: HTMLCanvasElement, opts: { count: number }): { morphTo(shape: SceneShape | 'hero', colorA: string, colorB: string): void; setProgress(p: number): void; destroy(): void }`
  - `window.__scene` (a mesma API, para motion.ts)

- [ ] **Step 1: Write failing tests**

`tests/capability.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { decideMotion } from '../src/scripts/capability'
const base = { reducedMotion: false, webgl: true, cores: 8, memory: 8, saveData: false }
describe('decideMotion', () => {
  it('full on capable device', () => expect(decideMotion(base)).toBe('full'))
  it('lite with reduced motion', () => expect(decideMotion({ ...base, reducedMotion: true })).toBe('lite'))
  it('lite without webgl', () => expect(decideMotion({ ...base, webgl: false })).toBe('lite'))
  it('lite on weak cpu', () => expect(decideMotion({ ...base, cores: 4 })).toBe('lite'))
  it('lite on low memory', () => expect(decideMotion({ ...base, memory: 4 })).toBe('lite'))
  it('lite on save-data', () => expect(decideMotion({ ...base, saveData: true })).toBe('lite'))
  it('unknown cores/memory does not block', () => expect(decideMotion({ reducedMotion: false, webgl: true })).toBe('full'))
})
```

`tests/shapes.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { SHAPES } from '../src/scripts/scene/shapes'
describe('shapes', () => {
  for (const [name, gen] of Object.entries(SHAPES)) {
    it(`${name} yields n points in bounds, deterministic`, () => {
      const a = gen(2000, 7), b = gen(2000, 7)
      expect(a.length).toBe(6000)
      expect(Array.from(a).every(v => Number.isFinite(v) && v >= -1 && v <= 1)).toBe(true)
      expect(a).toEqual(b)
    })
  }
})
```

- [ ] **Step 2: Run — expect FAIL.**

- [ ] **Step 3: Implement `capability.ts`**

```ts
export type Env = { reducedMotion: boolean; webgl: boolean; cores?: number; memory?: number; saveData?: boolean }
export function decideMotion(e: Env): 'full' | 'lite' {
  if (e.reducedMotion || !e.webgl || e.saveData) return 'lite'
  if (e.cores !== undefined && e.cores <= 4) return 'lite'
  if (e.memory !== undefined && e.memory <= 4) return 'lite'
  return 'full'
}
export function readEnv(): Env {
  const c = document.createElement('canvas')
  const webgl = !!(c.getContext('webgl2') || c.getContext('webgl'))
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return {
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    webgl, cores: nav.hardwareConcurrency, memory: nav.deviceMemory, saveData: nav.connection?.saveData,
  }
}
```

- [ ] **Step 4: Implement `shapes.ts`** — PRNG `mulberry32(seed)`; formas:
  - `hero`: esfera fibonacci com ruído radial (constelação).
  - `network`: 14 "clínicas" (clusters gaussianos em anel) + pontos ao longo das arestas até um hub central.
  - `waves`: 3 linhas horizontais (letras) moduladas por seno + ponto focal denso (símbolo do Linea).
  - `orgchart`: árvore 1→3→9 nós, pontos nos nós e nas conexões ortogonais.
  - `pitch`: retângulo de campo (bordas, linha central, círculo central, grandes áreas) no plano xz levemente inclinado.
  Todas fazem `clamp(-1,1)` no final.

- [ ] **Step 5: Implement `scene.ts`** — Three.js `WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })`, `setPixelRatio(Math.min(devicePixelRatio, 2))`; `BufferGeometry` com atributos `position` (forma atual), `target` (próxima), `rand`; `ShaderMaterial` (additive blending) com uniforms `uMix`, `uTime`, `uColorA`, `uColorB`, `uPointer`, `uSize`; vertex shader mistura `mix(position, target, easeInOut(uMix))` + ruído curl leve + repulsão ao `uPointer`; fragment shader desenha disco suave com cor por `rand`. `morphTo` copia a posição interpolada atual para `position`, grava a nova forma em `target`, anima `uMix` 0→1 em 1.4 s (GSAP se carregado, senão rAF). Pausa: `IntersectionObserver` no `.hero` **e** `document.visibilitychange`. Resize com `ResizeObserver`. Pointer em NDC; giroscópio opcional ignorado (YAGNI). `count`: 9000 desktop, 4000 se `innerWidth < 768`.

- [ ] **Step 6: Implement `boot.ts`**

```ts
import { decideMotion, readEnv } from './capability'
const mode = decideMotion(readEnv())
document.documentElement.dataset.motion = mode
if (mode === 'full') {
  const start = async () => {
    const [{ createScene }, { initMotion }] = await Promise.all([import('./scene/scene'), import('./motion')])
    const canvas = document.getElementById('scene') as HTMLCanvasElement | null
    const scene = canvas ? createScene(canvas, { count: innerWidth < 768 ? 4000 : 9000 }) : null
    ;(window as any).__scene = scene
    initMotion(scene)
    document.documentElement.classList.add('scene-ready')
  }
  ;('requestIdleCallback' in window ? requestIdleCallback : (f: () => void) => setTimeout(f, 200))(() => void start())
}
```
(`motion.ts` é criado na Task 6; até lá, criar stub `export function initMotion(_s: unknown) {}`.)

CSS: `.hero canvas { opacity: 0; transition: opacity 1.2s var(--ease) } .scene-ready .hero canvas { opacity: 1 } .scene-ready .hero-poster { opacity: 0 }`.

- [ ] **Step 7: Run tests — expect PASS.** Verificar no browser pane: partículas aparecem após o paint, reagem ao mouse; emular reduced motion → só pôster.
- [ ] **Step 8: Commit** — `git add -A && git commit -m "feat: cena WebGL do hero com gate de capacidade"`

---

### Task 6: Coreografia de scroll

**Files:**
- Create/replace: `src/scripts/motion.ts`
- Modify: `src/components/{Chapter,Metrics,Mockup}.astro` (classes/atributos apenas se faltarem)

**Interfaces:**
- Consumes: hooks de marcação da Task 4; API `createScene` da Task 5
- Produces: `initMotion(scene: ReturnType<typeof createScene> | null): void`

- [ ] **Step 1: Implementar**
  - Lenis (`lerp: 0.1`) ligado ao `gsap.ticker`; `ScrollTrigger.scrollerProxy` não necessário (Lenis nativo) — usar `lenis.on('scroll', ScrollTrigger.update)`.
  - Para cada `.chapter`: `ScrollTrigger.create({ trigger, start: 'top 60%', end: 'bottom 40%', onToggle: self => self.isActive && enter(chapter) })`; `enter` faz `gsap.to(document.body, { '--chapter-bg': bg, '--chapter': accent, duration: 1 })` e `scene?.morphTo(shape, accent, accent2)`. Voltando ao hero: `morphTo('hero', '#7c8cff', '#e9ecff')`.
  - Canvas fica `position: fixed; inset: 0; z-index: 0` quando `html[data-motion=full]`, com conteúdo acima (`z-index: 1`) — as partículas acompanham todos os capítulos; opacidade 0.35 fora do hero.
  - Título do capítulo: split por palavras (sem plugin pago — `span` manual no Astro com `data-split`) e reveal `y: 40%, opacity: 0 → 0`, stagger .04.
  - Métricas: ao entrar, anima de 0 até `data-to` com `snap: 1`, reescreve `textContent` com sufixo.
  - Mockups: `gsap.to(el, { yPercent: -depth*100, rotateX: 0 from 8deg, scrollTrigger: { scrub: true } })`.
  - Pin: apenas desktop (`ScrollTrigger.matchMedia({ '(min-width: 900px)': ... })`) — o bloco de texto do capítulo fica pinado enquanto 2–3 prints da MoveUp People trocam (crossfade) no lado direito.
  - `data-motion=lite`: `initMotion` nunca é chamado → nada pinado, valores finais já no HTML.
- [ ] **Step 2: Verificar** no browser pane: scroll suave, troca de paleta por capítulo, contadores, sem jank (Performance panel: sem long tasks > 50 ms durante scroll, checar via `mcp__chrome-devtools__performance_start_trace` se disponível). Reduced motion: nada anima.
- [ ] **Step 3: Commit** — `git add -A && git commit -m "feat: coreografia de scroll por capítulo"`

---

### Task 7: Páginas de case

**Files:**
- Create: `src/pages/[lang]/work/[slug].astro`, `src/components/ArchDiagram.astro`
- Modify: `tests/build.test.ts` (troca `it.todo` de case pages por `it`)

**Interfaces:**
- Consumes: `featured`, `bySlug`, `Project.arch`, `Mockup`, `Metrics`, `StackChips`

- [ ] **Step 1:** Trocar o `it.todo('case pages and 404 exist')` por `it` (só a parte de case pages; 404 fica para Task 8 — dividir em dois `it`). Rodar → FAIL.
- [ ] **Step 2: Implementar**
  - `getStaticPaths`: `LANGS.flatMap(lang => featured.map(p => ({ params: { lang, slug: p.slug }, props: { project: p } })))`.
  - Layout: hero do case (logo, nome, pitch, status, period, role), Problema → Solução, Destaques (lista numerada grande), Arquitetura (`ArchDiagram`), galeria (`screens`, ou composição de marca), Stack + Integrações, CTA, navegação "anterior/próximo projeto", link voltar.
  - `ArchDiagram.astro`: SVG `viewBox="0 0 800 420"`, nós como `rect` arredondados com label, arestas como `path` curvos; animação CSS `stroke-dashoffset` de fluxo (partícula `circle` com `offset-path`) só quando `html[data-motion=full]`; `role="img"` + `aria-label` com a lista de nós.
- [ ] **Step 3: Run test — PASS.**
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat: páginas de case com diagrama de arquitetura"`

---

### Task 8: Acabamento — nav, transições, SEO, 404

**Files:**
- Create: `src/pages/404.astro`, `public/robots.txt`, `src/pages/sitemap.xml.ts`, `public/favicon.svg`, `src/assets/og/og-en.png`, `src/assets/og/og-pt.png`
- Modify: `Base.astro`, `Nav.astro`, `tests/build.test.ts`

- [ ] **Step 1:** Ativar o `it` do 404 no teste → FAIL.
- [ ] **Step 2: Implementar**
  - `404.astro`: bilíngue lado a lado ("Page not found / Página não encontrada") com links para `/en/` e `/pt/`; cena não carrega.
  - Nav fixa com blur, links âncora (#work, #about, #contact), `LangSwitch` que leva à mesma rota no outro idioma (`altLang` + path atual).
  - `<ClientRouter />` (View Transitions do Astro) com `transition:name` no logo do projeto entre capítulo → case. Reexecutar `boot` em `astro:page-load` e destruir a cena em `astro:before-swap`.
  - Cursor customizado (desktop, `pointer: fine`, `data-motion=full`): círculo que cresce sobre links; nunca esconde o cursor nativo em inputs.
  - Sitemap com as 2 homes + 8 cases; `robots.txt` apontando para ele. OG images 1200×630 geradas uma vez com Playwright a partir de uma rota interna `/og/[lang]` (excluída do sitemap) e salvas em `src/assets/og/`.
  - favicon: monograma "GA" em SVG.
- [ ] **Step 3: Run all tests — PASS.** `on-pc bunx vitest run && on-pc bunx astro check`
- [ ] **Step 4: Commit** — `git add -A && git commit -m "feat: nav, transições, SEO e 404"`

---

### Task 9: Verificação visual e de acessibilidade

- [ ] **Step 1:** `bun run build && bunx astro preview --port 4321` (via `.claude/launch.json` config `portfolio-preview`). No browser pane:
  - Desktop 1440×900: percorrer home inteira em EN e PT, 4 cases, 404. Screenshots.
  - Mobile 375×812: sem scroll horizontal (`document.documentElement.scrollWidth <= innerWidth` via javascript_tool), textos cabem, CTA tocáveis (≥ 44 px).
  - `colorScheme` e reduced motion emulados: página estática completa.
  - Teclado: Tab do topo ao rodapé, foco sempre visível, skip link funciona.
- [ ] **Step 2:** Corrigir o que falhar; cada correção com commit próprio.
- [ ] **Step 3:** `git commit` final da task.

---

### Task 10: Deploy na Cloudflare e Lighthouse

**Files:**
- Create: `wrangler.jsonc`

- [ ] **Step 1:**
```jsonc
{
  "name": "gabriel-aguiar",
  "compatibility_date": "2026-09-30",
  "assets": { "directory": "./dist", "not_found_handling": "404-page", "html_handling": "auto-trailing-slash" }
}
```
- [ ] **Step 2:** `bunx wrangler whoami` (confirmar conta); `bun run deploy`. Registrar a URL `*.workers.dev` e atualizar `site` em `astro.config.mjs` se o subdomínio diferir; redeploy.
- [ ] **Step 3:** Lighthouse mobile na URL publicada (skill `web-perf` / `mcp__chrome-devtools__lighthouse_audit`). Meta: performance ≥ 90, LCP < 2,5 s, CLS < 0,1, acessibilidade ≥ 95. Corrigir e redeployar até bater.
- [ ] **Step 4: Commit** — `git add -A && git commit -m "chore: deploy Cloudflare"`
