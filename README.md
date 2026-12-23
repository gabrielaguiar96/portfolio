# Gabriel Aguiar — portfolio

[![I build the software people actually use.](public/og-en.png)](https://gabrielaguiar.app)

Source code of **[gabrielaguiar.app](https://gabrielaguiar.app)**: my case studies, in English and Portuguese, plus the scripts that build my CVs.

*[Em português](#em-português)*

## How it works

- **Static first.** Astro renders every page to HTML, readable without JavaScript.
- **Motion only when it fits.** The Three.js particle scene and the GSAP + Lenis scroll run in "full" mode. Devices with weak hardware, no WebGL, data saver or reduced motion get the "lite" version ([`capability.ts`](src/scripts/capability.ts)).
- **Bilingual by type.** Every text is an `{ en, pt }` pair, and the tests fail if a translation is missing.
- **Content apart from layout.** Each case study is one typed file in [`src/content/projects`](src/content/projects).

**Stack:** Astro · TypeScript · Three.js · GSAP · Lenis · Vitest · Cloudflare Pages

## Run it

Requires [Bun](https://bun.sh) and Node.js 22.12+.

```bash
bun install
bun run dev      # local server
bun run test     # unit tests + checks on the built site
bun run check    # type check
bun run build    # static site in dist/
```

Use `bun run test`, not `bun test`: the suite runs on Vitest.

## Structure

| Path | What it holds |
| --- | --- |
| `src/content/` | Site copy and case studies |
| `src/pages/` | Routes: `/en/`, `/pt/` and `/<lang>/work/<slug>/` |
| `src/scripts/` | Particle scene, scroll motion and capability check |
| `cv/` | CV sources and generators (visual PDF, ATS PDF and DOCX) |
| `scripts/` | Social images, screenshots and browser checks |
| `tests/` | Vitest suite |

The CV generators and the files in `scripts/` use Playwright. Install its browser once, then run them with Node:

```bash
bunx playwright install chromium
node cv/build.mjs        # visual CV
node cv/build-ats.mjs    # ATS CV
```

## Credits

Music and artwork in the Linea screenshots and video: [Josh Woodward](https://www.joshwoodward.com), CC BY 4.0. Artwork cropped; lyrics overlaid on the video.

---

## Em português

Código do **[gabrielaguiar.app](https://gabrielaguiar.app/pt/)**: meus cases, em português e inglês, e os scripts que geram meus currículos.

O site é estático (Astro) e pode ser lido sem JavaScript. As partículas em Three.js e a rolagem animada só ligam em aparelhos que dão conta, e nunca para quem pediu menos movimento. Os textos ficam em `src/content/`, sempre nos dois idiomas.

Para rodar, com [Bun](https://bun.sh) e Node.js 22.12+:

```bash
bun install
bun run dev
```
