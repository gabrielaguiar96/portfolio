// Captures the public Sou Leão site for the portfolio chapter (public content only).
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'

import { fileURLToPath } from 'node:url'
const OUT = fileURLToPath(new URL('../src/assets/screens/sou-leao/', import.meta.url))
const hideBanners = '[class*=cookie],[id*=cookie],[class*=consent],[id*=consent],[id*=google_ads],ins.adsbygoogle{display:none!important}'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await page.goto('https://www.souleao.com.br/', { waitUntil: 'networkidle', timeout: 90000 })
await page.addStyleTag({ content: hideBanners })
await page.waitForTimeout(1500)
await page.screenshot({ path: OUT + 'home.png' })
const link = await page.locator('main a[href*="/noticias/"]').first().getAttribute('href')
await page.goto(new URL(link, 'https://www.souleao.com.br').href, { waitUntil: 'networkidle', timeout: 90000 })
await page.addStyleTag({ content: hideBanners })
await page.waitForTimeout(1500)
await page.screenshot({ path: OUT + 'article.png' })
console.log('captured', link)
await browser.close()
