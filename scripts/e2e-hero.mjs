// E2E: the hero particle scene must be running without any user interaction.
// Usage: node scripts/e2e-hero.mjs [baseUrl]   (default: http://localhost:4322)
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'
const B = process.argv[2] || 'http://localhost:4322'
const b = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto(B + '/en/', { waitUntil: 'load' })
await p.waitForTimeout(3500)
const state = await p.evaluate(() => ({ ready: document.documentElement.classList.contains('scene-ready'), motion: document.documentElement.dataset.motion }))
const shot = () => p.locator('#scene').screenshot()
const a = await shot()
await p.waitForTimeout(700)
const c = await shot()
const moving = Buffer.compare(a, c) !== 0
console.log(`${state.ready && moving ? 'PASS' : 'FAIL'} scene-ready=${state.ready} motion=${state.motion} frames-differ=${moving}`)
await b.close()
process.exit(state.ready && moving ? 0 : 1)
