// E2E regression: menu anchor links must scroll (run against a preview or the live URL).
// Usage: node scripts/e2e-nav.mjs [baseUrl]   (default: http://localhost:4322)
import { chromium } from '/Users/gabriel/Documents/atsproject/node_modules/playwright/index.mjs'
const B = process.argv[2] || 'http://localhost:4322'
const b = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] })
let fails = 0
for (const warm of [false, true, true, true]) {
  for (const id of ['about', 'contact', 'work', 'contact']) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
    const errs = []; p.on('pageerror', e => errs.push(e.message))
    await p.goto(B + '/pt/', { waitUntil: 'networkidle' })
    if (warm) { await p.mouse.move(600, 400); await p.waitForTimeout(2500) }
    await p.click(`.nav a[href="#${id}"]`)
    await p.waitForTimeout(3000)
    const r = await p.evaluate(i => ({ y: Math.round(scrollY), top: Math.round(document.getElementById(i).getBoundingClientRect().top), hash: location.hash, motion: document.documentElement.dataset.motion }), id)
    const ok = Math.abs(r.top) < 200
    if (!ok) fails++
    console.log(`${ok ? 'PASS' : 'FAIL'} warm=${warm} #${id}`, JSON.stringify(r), errs.join(' | '))
    await p.close()
  }
}
await b.close()
process.exit(fails ? 1 : 0)
