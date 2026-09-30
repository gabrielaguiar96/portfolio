// Builds the ATS-friendly CV from cv/ats-content.mjs:
//   cv/Gabriel-Aguiar-Fernandes-CV-ATS.pdf and .docx (+ copies in public/cv/).
// Plain single-column layout, standard section names, no images/tables/columns, real text.
// Usage: node cv/build-ats.mjs
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, LevelFormat, Packer, Paragraph, TextRun } from 'docx'
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { cv } from './ats-content.mjs'

const dir = fileURLToPath(new URL('.', import.meta.url))
const base = dir + 'Gabriel-Aguiar-Fernandes-CV-ATS'
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const link = s => (cv.links[s] ? `<a href="${cv.links[s]}">${esc(s)}</a>` : esc(s))

// ---------- PDF (HTML → Chrome) ----------
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${cv.name} - CV</title>
<style>
  @page { size: A4; margin: 13mm 16mm; }
  body { font: 10.3pt/1.42 Arial, Helvetica, sans-serif; color: #000; margin: 0; }
  h1 { font-size: 20pt; margin: 0; }
  .title { font-size: 11pt; margin: 2pt 0 4pt; }
  .contact { font-size: 9.8pt; margin: 0; }
  a { color: #000; text-decoration: none; }
  h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: .04em; margin: 12pt 0 4pt; padding-bottom: 2pt; border-bottom: 1px solid #000; }
  h3 { font-size: 10.5pt; margin: 7pt 0 0; }
  .meta { margin: 0; font-style: italic; }
  ul { margin: 2pt 0 0; padding-left: 14pt; }
  li { margin: 1.5pt 0; }
  p { margin: 0; }
  .skill { margin: 2pt 0; }
  h2, h3, .meta { break-after: avoid; page-break-after: avoid; }
  .entry { break-inside: avoid; page-break-inside: avoid; }
</style></head><body>
<h1>${esc(cv.name)}</h1>
<p class="title">${esc(cv.title)}</p>
<p class="contact">${cv.contact.map(link).join(' | ')}</p>

<h2>Summary</h2>
<p>${esc(cv.summary)}</p>

<h2>Experience</h2>
${cv.experience.map(j => `<div class="entry"><h3>${esc(j.role)} | ${esc(j.org)}</h3><p class="meta">${esc(j.when)} | ${esc(j.where)}</p><ul>${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('\n')}

<h2>Projects</h2>
${cv.projects.map(p => `<div class="entry"><h3>${esc(p.name)}</h3><p class="meta">${esc(p.meta)}</p><ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('\n')}

<h2>Skills</h2>
${cv.skills.map(([k, v]) => `<p class="skill"><b>${esc(k)}:</b> ${esc(v)}</p>`).join('\n')}

<h2>Education</h2>
${cv.education.map(([d, s, y]) => `<p class="skill"><b>${esc(d)}</b> | ${esc(s)} | ${esc(y)}</p>`).join('\n')}

<h2>Languages</h2>
<p>${esc(cv.languages)}</p>
</body></html>`
writeFileSync(dir + 'ats.html', html)

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('file://' + dir + 'ats.html', { waitUntil: 'load' })
await page.pdf({ path: base + '.pdf', format: 'A4', printBackground: false, preferCSSPageSize: true })
await browser.close()

// ---------- DOCX ----------
const font = 'Arial'
const run = (text, o = {}) => new TextRun({ text, font, size: o.size ?? 21, bold: o.bold, italics: o.italics })
const heading = text =>
  new Paragraph({
    spacing: { before: 240, after: 80 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000', space: 2 } },
    children: [run(text.toUpperCase(), { bold: true, size: 22 })],
  })
const bullet = text => new Paragraph({ numbering: { reference: 'dots', level: 0 }, spacing: { after: 30 }, children: [run(text)] })
const contactRuns = cv.contact.flatMap((c, i) => {
  const sep = i ? [run(' | ', { size: 20 })] : []
  const node = cv.links[c]
    ? new ExternalHyperlink({ link: cv.links[c], children: [new TextRun({ text: c, font, size: 20, style: 'Hyperlink' })] })
    : run(c, { size: 20 })
  return [...sep, node]
})

const doc = new Document({
  creator: cv.name,
  title: `${cv.name} - CV`,
  numbering: { config: [{ reference: 'dots', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 220 } } } }] }] },
  sections: [
    {
      properties: { page: { margin: { top: 850, bottom: 850, left: 960, right: 960 } } },
      children: [
        new Paragraph({ children: [run(cv.name, { bold: true, size: 40 })] }),
        new Paragraph({ spacing: { after: 60 }, children: [run(cv.title, { size: 22 })] }),
        new Paragraph({ children: contactRuns }),
        heading('Summary'),
        new Paragraph({ children: [run(cv.summary)] }),
        heading('Experience'),
        ...cv.experience.flatMap(j => [
          new Paragraph({ keepNext: true, spacing: { before: 140 }, children: [run(`${j.role} | ${j.org}`, { bold: true })] }),
          new Paragraph({ keepNext: true, children: [run(`${j.when} | ${j.where}`, { italics: true })] }),
          ...j.bullets.map(bullet),
        ]),
        heading('Projects'),
        ...cv.projects.flatMap(p => [
          new Paragraph({ keepNext: true, spacing: { before: 140 }, children: [run(p.name, { bold: true })] }),
          new Paragraph({ keepNext: true, children: [run(p.meta, { italics: true })] }),
          ...p.bullets.map(bullet),
        ]),
        heading('Skills'),
        ...cv.skills.map(([k, v]) => new Paragraph({ spacing: { after: 40 }, children: [run(`${k}: `, { bold: true }), run(v)] })),
        heading('Education'),
        ...cv.education.map(([d, s, y]) => new Paragraph({ spacing: { after: 40 }, children: [run(d, { bold: true }), run(` | ${s} | ${y}`)] })),
        heading('Languages'),
        new Paragraph({ children: [run(cv.languages)] }),
      ],
    },
  ],
})
writeFileSync(base + '.docx', await Packer.toBuffer(doc))

mkdirSync(dir + '../public/cv', { recursive: true })
for (const ext of ['.pdf', '.docx']) copyFileSync(base + ext, dir + '../public/cv/Gabriel-Aguiar-Fernandes-CV-ATS' + ext)
console.log('ats pdf + docx ok')
