// Renders the 1200×630 social images (public/og-en.png, public/og-pt.png) from the site copy.
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

const root = fileURLToPath(new URL('..', import.meta.url))
const font = f => `data:font/woff2;base64,${readFileSync(`${root}node_modules/@fontsource-variable/${f}`).toString('base64')}`
const copy = {
  en: { eyebrow: 'AI Builder · People Ops background', title: 'I build the software people actually use.' },
  pt: { eyebrow: 'AI Builder · vindo de People Ops', title: 'Eu construo o software que as pessoas realmente usam.' },
}
const photo = `data:image/jpeg;base64,${readFileSync(`${root}src/assets/gabriel.jpeg`).toString('base64')}`
const dots = Array.from({ length: 420 }, (_, i) => {
  const g = Math.PI * (3 - Math.sqrt(5)), y = 1 - (i / 419) * 2, r = Math.sqrt(1 - y * y), z = Math.sin(g * i) * r
  return `<circle cx="${(900 + Math.cos(g * i) * r * 260).toFixed(1)}" cy="${(315 + y * 260).toFixed(1)}" r="${(1 + (z + 1) * 1.3).toFixed(2)}" fill="${i % 4 ? '#dfe4ff' : '#6f7dff'}" opacity="${(0.25 + (z + 1) * 0.35).toFixed(2)}"/>`
}).join('')

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const [lang, c] of Object.entries(copy)) {
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:SG;src:url(${font('space-grotesk/files/space-grotesk-latin-wght-normal.woff2')}) format('woff2');font-weight:300 700}
    @font-face{font-family:IN;src:url(${font('inter/files/inter-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
    body{margin:0;width:1200px;height:630px;background:#07080c;color:#f4f6fb;font-family:IN;overflow:hidden;position:relative}
    svg{position:absolute;inset:0}
    .glow{position:absolute;right:-120px;top:-40px;width:760px;height:760px;border-radius:50%;background:radial-gradient(closest-side,rgba(111,125,255,.35),rgba(111,125,255,.08) 55%,transparent)}
    .in{position:absolute;left:72px;top:72px;right:420px;bottom:64px;display:flex;flex-direction:column}
    .eb{display:inline-flex;align-self:flex-start;gap:10px;align-items:center;padding:8px 16px;border:1px solid rgba(255,255,255,.12);border-radius:999px;font-size:18px;letter-spacing:.12em;text-transform:uppercase;color:#a9b0c2}
    .eb i{width:9px;height:9px;border-radius:50%;background:#3ddc97}
    h1{font-family:SG;font-weight:600;font-size:72px;line-height:.95;letter-spacing:-.045em;margin:36px 0 0}
    .me{margin-top:auto;display:flex;align-items:center;gap:14px;font-size:24px;font-weight:600}
    .mono{width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #8b98ff}
  </style></head><body><div class="glow"></div><svg viewBox="0 0 1200 630">${dots}</svg>
  <div class="in"><span class="eb"><i></i>${c.eyebrow}</span><h1>${c.title}</h1><div class="me"><img class="mono" src="${photo}">Gabriel Aguiar</div></div></body></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${root}public/og-${lang}.png` })
  console.log('og', lang)
}
await browser.close()
