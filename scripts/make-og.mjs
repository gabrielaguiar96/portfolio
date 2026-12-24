// Renders the 1200×630 social images (public/og-en.png, public/og-pt.png) from the opening of the home page.
// bun run build && bun run preview, then: node scripts/make-og.mjs [http://localhost:4321]
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const base = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '')
const out = fileURLToPath(new URL('../public/', import.meta.url))
// Only what can be read in a small preview: name, sentence, screens and project icons.
const css = `
  .site .open { --h: 630px; --st: 104px; --u: .86px; --v: .74px }
  .top nav, .say p, .say .act, .strip em, .strip small, .dn, .skip, astro-dev-toolbar { display: none !important }
  .site .top { height: 96px; padding: 0 52px } .site .top b { font-size: 30px; gap: 16px } .site .top b img { width: 60px; height: 60px }
  .site .say { padding: 0 0 150px 52px; width: 700px }
  .strip strong { font-size: 21px !important } .strip a { flex-direction: row !important; align-items: center !important; justify-content: flex-start !important; gap: 12px !important }
  .site .strip a:first-child { padding-left: 24px } .strip { grid-template-columns: 1.02fr 1.22fr 1fr .86fr .8fr !important }
  .ic { width: 48px !important; height: 48px !important }`

const browser = await chromium.launch()
for (const lang of ['en', 'pt']) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await page.goto(`${base}/${lang}/?i=0`)
  await page.addStyleTag({ content: css })
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.querySelectorAll('.open img')].map(i => ((i.loading = 'eager'), i.decode().catch(() => {})))]))
  await page.screenshot({ path: `${out}og-${lang}.png` })
  await page.close()
  console.log('og', lang)
}
await browser.close()
