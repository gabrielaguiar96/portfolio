// Builds the visual CV: cv/template.html → cv/cv.html → cv/Gabriel-Aguiar-Fernandes-CV.pdf (+ copy in public/cv/).
// Usage: node cv/build.mjs
import { chromium } from 'playwright'
import QRCode from 'qrcode'
import sharp from 'sharp'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('.', import.meta.url))
const assets = dir + '../src/assets/'

/** Same icon colors and room around the mark as src/components/ProjectIcon.astro. */
const icons = {
  evuli: ['#2a6cf5', '-40 -40 406 406'],
  'moveup-people': ['#e8267f', '-14 -26 100 98'],
  'sou-leao': ['#021a47'],
  linea: ['#14171e'],
  xone: ['#17904d', '-70 -170 780 800'],
}
const mark = (slug, box, cls) => `<svg class="${cls}" viewBox="${box}">${readFileSync(`${assets}marks/${slug}.svg`, 'utf8').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')}</svg>`
/** Picture from the site as a JPEG three times as wide as it prints, so the PDF stays small. */
const picture = async (name, width) =>
  `data:image/jpeg;base64,${(await sharp(`${assets}${name}.webp`).resize({ width: width * 3, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 86, mozjpeg: true }).toBuffer()).toString('base64')}`

const qr = (await QRCode.toString('https://gabrielaguiar.app', { type: 'svg', margin: 0, color: { dark: '#0a1f6b', light: '#ffffff' }, errorCorrectionLevel: 'M' })).replace(/^<\?xml[^>]*>/, '')

/** {{qr}}, {{icon:slug}}, {{glyph:slug}} and {{img:path:printed width in px}} */
const fill = {
  qr: () => qr,
  icon: async slug => {
    const [color, box] = icons[slug]
    return `<span class="ic" style="background:${color}">${box ? mark(slug, box, '') : `<img src="${await picture('marks/' + slug, 40)}" alt="" />`}</span>`
  },
  glyph: slug => mark(slug, '0 0 326 326', 'glyph'),
  img: (name, width) => picture(name, +width),
}
let html = readFileSync(dir + 'template.html', 'utf8')
for (const [tag, kind, ...args] of new Map([...html.matchAll(/\{\{(\w+)(?::([^:}]+))?(?::(\d+))?\}\}/g)].map(m => [m[0], m])).values()) {
  html = html.replaceAll(tag, await fill[kind](...args))
}
writeFileSync(dir + 'cv.html', html)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 })
await page.goto('file://' + dir + 'cv.html', { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
/** Text that leaves its block or goes over a picture. */
const problems = await page.evaluate(() => {
  const out = []
  for (const box of document.querySelectorAll('[data-box]')) {
    const b = box.getBoundingClientRect()
    const shots = [...box.querySelectorAll('.shot')].map(s => s.getBoundingClientRect())
    const texts = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
    for (let el; (el = texts.nextNode()); ) {
      const range = document.createRange()
      range.selectNodeContents(el)
      for (const r of range.getClientRects()) {
        if (r.left < b.left || r.right > b.right || r.top < b.top || r.bottom > b.bottom) out.push(`outside: ${el.textContent.trim().slice(0, 40)}`)
        if (shots.some(s => r.left < s.right && r.right > s.left && r.top < s.bottom && r.bottom > s.top)) out.push(`over picture: ${el.textContent.trim().slice(0, 40)}`)
      }
    }
  }
  return [...new Set(out)]
})
const pdf = dir + 'Gabriel-Aguiar-Fernandes-CV.pdf'
await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true })
for (const [i, el] of (await page.$$('.page')).entries()) await el.screenshot({ path: `${dir}preview-${i + 1}.png` })
await browser.close()
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
mkdirSync(dir + '../public/cv', { recursive: true })
copyFileSync(pdf, dir + '../public/cv/Gabriel-Aguiar-Fernandes-CV.pdf')
console.log('pdf ok')
