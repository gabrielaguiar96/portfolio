// Builds the visual CV: cv/template.html → cv/cv.html → cv/Gabriel-Aguiar-Fernandes-CV.pdf (+ copy in public/cv/).
// Usage: node cv/build.mjs
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'
import QRCode from 'qrcode'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('.', import.meta.url))
const url = 'https://gabrielaguiar.pages.dev'

const qr = (await QRCode.toString(url, { type: 'svg', margin: 0, color: { dark: '#07080c', light: '#ffffff' }, errorCorrectionLevel: 'M' })).replace(/^<\?xml[^>]*>/, '')

// Constellation sphere (same fibonacci layout as the site's hero poster).
const sphere = Array.from({ length: 420 }, (_, i) => {
  const g = Math.PI * (3 - Math.sqrt(5)), y = 1 - (i / 419) * 2, r = Math.sqrt(1 - y * y), z = Math.sin(g * i) * r
  return `<circle cx="${(500 + Math.cos(g * i) * r * 400).toFixed(1)}" cy="${(500 + y * 400).toFixed(1)}" r="${(1.4 + (z + 1) * 1.7).toFixed(2)}" fill="${i % 4 ? '#dfe4ff' : '#7c8cff'}" opacity="${(0.12 + (z + 1) * 0.28).toFixed(2)}"/>`
}).join('')
const glow = '<defs><radialGradient id="g"><stop offset="0" stop-color="#7c8cff" stop-opacity=".35"/><stop offset=".6" stop-color="#7c8cff" stop-opacity=".06"/><stop offset="1" stop-color="#7c8cff" stop-opacity="0"/></radialGradient></defs><circle cx="500" cy="500" r="480" fill="url(#g)"/>'

// by-evuli network: clinics around a hub.
const net = Array.from({ length: 15 }, (_, i) => {
  const a = (i / 15) * Math.PI * 2, x = 200 + Math.cos(a) * 150, y = 55 + Math.sin(a) * 42
  return `<line x1="200" y1="55" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#5aa2ff" stroke-opacity=".35" stroke-dasharray="3 4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#0a1a3f" stroke="#5aa2ff"/>`
}).join('')

const html = readFileSync(dir + 'template.html', 'utf8').replace('{{QR}}', qr).replace('{{SPHERE}}', glow + sphere).replace('{{NETWORK}}', net)
writeFileSync(dir + 'cv.html', html)

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('file://' + dir + 'cv.html', { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
const overflow = await page.evaluate(() => [...document.querySelectorAll('.page')].map(p => p.scrollHeight - p.clientHeight))
const pdf = dir + 'Gabriel-Aguiar-Fernandes-CV.pdf'
await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true })
await page.setViewportSize({ width: 794, height: 1123 })
for (const [i, el] of (await page.$$('.page')).entries()) await el.screenshot({ path: `${dir}preview-${i + 1}.png` })
await browser.close()
mkdirSync(dir + '../public/cv', { recursive: true })
copyFileSync(pdf, dir + '../public/cv/Gabriel-Aguiar-Fernandes-CV.pdf')
console.log('pdf ok; page overflow px:', overflow.join(', '))
