# Gabriel Aguiar — portfolio

[![I build software for people who run clinics. By Evuli, MoveUp People, Sou Leão, Linea and xone.](public/og-en.png)](https://gabrielaguiar.app)

Source code of **[gabrielaguiar.app](https://gabrielaguiar.app)**: my projects, in English and Portuguese, plus the scripts that build my CVs.

*[Em português](#em-português)*

## How it works

- **Static first.** Astro renders every page to HTML, readable without JavaScript.
- **Light motion, no libraries.** The opening moves from project to project with CSS and [one small script](src/scripts/home.ts). It can be paused, and it stays still for anyone who asked for reduced motion.
- **Each project has its own world.** Colours, backdrop and an interactive example built from its content.
- **Bilingual by type.** Every text is an `{ en, pt }` pair, and the tests fail if a translation is missing.
- **Content apart from layout.** Each project is one typed file in [`src/content/projects`](src/content/projects).

**Stack:** Astro · TypeScript · Vitest · Playwright · Cloudflare Pages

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
| `src/content/` | Site copy and projects |
| `src/components/` | Pieces of the home page (`home/`) and of each project page (`project/`) |
| `src/pages/` | Routes: `/en/`, `/pt/` and `/<lang>/work/<slug>/` |
| `src/styles/` | `site.css` for shared pieces and the home, `project.css` for project pages |
| `src/scripts/` | Opening rotation, fixed bar and interactive examples |
| `cv/` | CV sources and generators (visual PDF, ATS PDF and DOCX) |
| `scripts/` | Social images and browser checks |
| `tests/` | Vitest suite |

The CV generators and the files in `scripts/` use Playwright. Install its browser once, then run them with Node:

```bash
bunx playwright install chromium
node cv/build.mjs        # visual CV
node cv/build-ats.mjs    # ATS CV
```

With the built site running (`bun run build && bun run preview`):

```bash
node scripts/check-pages.mjs    # layout, links, examples and video, in eight window sizes
node scripts/make-og.mjs        # social images
```

## Credits

Screens with people use made-up data (By Evuli) or anonymized data (MoveUp People). xone is owned by [dlundqvist](https://github.com/dlundqvist/xone); I help maintain it.

Music and artwork in the Linea screenshots and video: [Josh Woodward](https://www.joshwoodward.com), CC BY 4.0. Artwork cropped; lyrics overlaid on the video.

---

## Em português

Código do **[gabrielaguiar.app](https://gabrielaguiar.app/pt/)**: meus projetos, em português e inglês, e os scripts que geram meus currículos.

O site é estático (Astro) e pode ser lido sem JavaScript. A abertura troca de projeto sozinha, pode ser pausada e fica parada para quem pediu menos movimento. Os textos ficam em `src/content/`, sempre nos dois idiomas.

Para rodar, com [Bun](https://bun.sh) e Node.js 22.12+:

```bash
bun install
bun run dev
```
