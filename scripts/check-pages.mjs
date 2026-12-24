// Opens every page and checks layout, links, examples, video and rotation.
// bun run build && bun run preview, then: node scripts/check-pages.mjs [http://localhost:4321] [chromium|firefox|webkit]
import * as engines from 'playwright'

const base = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '')
const slugs = ['evuli', 'moveup-people', 'sou-leao', 'linea', 'xone']
const sizes = [[1920, 970], [1728, 900], [1440, 780], [1280, 640], [1180, 820], [900, 1100], [390, 780], [360, 640]]
const pages = ['', ...slugs.map(s => `work/${s}/`)]
const problems = []
const browser = await engines[process.argv[3] ?? 'chromium'].launch()

async function open(path, [width, height], options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options })
  const name = `${path} ${width}x${height}`
  page.fail = text => problems.push(`${name}: ${text}`)
  page.setDefaultTimeout(8000)
  page.on('pageerror', e => page.fail(e.message))
  page.on('console', m => m.type() === 'error' && page.fail(m.text()))
  page.on('response', r => r.status() >= 400 && page.fail(`${r.status()} ${r.url()}`))
  await page.goto(base + path)
  return page
}

/** Nothing scrolls sideways, no text is cut, every picture loads and every big screen fits the window. */
async function layout(lang, path, size) {
  const page = await open(`/${lang}/${path}`, size)
  const found = await page.evaluate(async () => {
    const all = selector => [...document.querySelectorAll(selector)].filter(e => e.getClientRects().length)
    const label = e => `${e.tagName.toLowerCase()} "${e.textContent.trim().slice(0, 30)}"`
    const images = all('img')
    images.forEach(i => (i.loading = 'eager'))
    await Promise.all([document.fonts.ready, ...images.map(i => i.decode().catch(() => {}))])
    const out = []
    if (document.documentElement.scrollWidth > innerWidth) out.push(`page is ${document.documentElement.scrollWidth - innerWidth}px too wide`)
    for (const i of images) if (!i.naturalWidth) out.push(`broken picture ${i.src}`)
    for (const e of all('h1,h2,h3,h4,p,a,dd,dt,li,button,td,blockquote,pre div,strong,small,.kd')) {
      if (getComputedStyle(e).display === 'inline' || e.matches('.nx, .cm ol > li')) continue
      if (e.scrollWidth > e.clientWidth + 2) out.push(`cut text in ${label(e)}`)
      const r = e.getBoundingClientRect()
      if (!e.closest('.bar, .skip') && (r.right > innerWidth + 1 || r.left < -1)) out.push(`outside the page: ${label(e)}`)
    }
    for (const box of all('.dm, .kd, .no2')) {
      const outer = box.getBoundingClientRect()
      for (const e of box.querySelectorAll('*')) {
        const r = e.getBoundingClientRect()
        if (r.width && !e.closest('svg') && !e.matches('.bg') && (r.right > outer.right + 1 || r.bottom > outer.bottom + 1)) out.push(`outside its box: ${label(e)}`)
      }
    }
    for (const e of all('.win, .ci, .vs, video')) if (e.offsetHeight > innerHeight - 52 && !e.matches('.kk, .gl, .cl, .ob') && innerWidth > 760) out.push(`taller than the window: ${e.className}`)
    if (innerWidth <= 760)
      for (const e of all('a, button')) {
        const r = e.getBoundingClientRect()
        if (!e.closest('.nt, .tt small, .top b, .skip') && !e.matches('.skip') && (r.height < 40 || r.width < 34)) out.push(`small touch target ${label(e)} ${Math.round(r.width)}x${Math.round(r.height)}`)
      }
    return out
  })
  found.forEach(page.fail)
  await page.close()
}

/** Home → project → back, next project all the way round, fixed bar, language switch. */
async function navigation(lang, size) {
  const page = await open(`/${lang}/`, size)
  const expect = async path => {
    await page.waitForURL(url => url.pathname === `/${lang}/${path}`, { timeout: 5000 }).catch(() => page.fail(`expected ${path}, got ${page.url()}`))
  }
  for (const [i, slug] of slugs.entries()) {
    await page.goto(`${base}/${lang}/`)
    await page.click(`#work-${slug} .act a`)
    await expect(`work/${slug}/`)
    await page.click('.bk')
    await expect('')
    await page.waitForFunction(id => Math.abs(document.getElementById(id).getBoundingClientRect().top - 52) < 4, `work-${slug}`, { timeout: 5000 }).catch(() => page.fail(`back link misses ${slug}`))
    await page.waitForFunction(k => document.querySelectorAll('.bar a')[k].getAttribute('aria-current') === 'true', i, { timeout: 3000 }).catch(() => page.fail(`bar does not mark ${slug}`))
  }
  await page.goto(`${base}/${lang}/work/${slugs[0]}/`)
  for (let i = 1; i <= slugs.length; i++) {
    await page.click('.nx')
    await expect(`work/${slugs[i % slugs.length]}/`)
  }
  for (const slug of slugs.slice(1)) {
    await page.evaluate(() => document.querySelector('.cm').scrollIntoView({ behavior: 'instant' }))
    await page.click(`.bar a[href$="/${slug}/"]`)
    await expect(`work/${slug}/`)
  }
  await page.click('.lang')
  const other = lang === 'pt' ? 'en' : 'pt'
  await page.waitForURL(url => url.pathname === `/${other}/work/xone/`, { timeout: 5000 }).catch(() => page.fail(`language switch went to ${page.url()}`))
  await page.close()
}

/** Each option of the example shows its own block, and only that one. */
async function examples(slug, size) {
  const page = await open(`/pt/work/${slug}/`, size)
  const buttons = page.locator('[data-c]')
  for (let i = 0; i < (await buttons.count()); i++) {
    await buttons.nth(i).click()
    const wrong = await page.evaluate(i => {
      const shown = [...document.querySelectorAll('[data-v]')].filter(e => getComputedStyle(e).visibility === 'visible').map(e => Number(e.dataset.v))
      const rows = [...document.querySelectorAll('[data-r]:not(.no)')].map(e => Number(e.dataset.r))
      const name = document.querySelector(`[data-c="${i}"]`).textContent
      const mislabelled = [...document.querySelectorAll('[data-r]:not(.no)')].some(e => e.cells[0].textContent !== name)
      const pressed = [...document.querySelectorAll('[aria-pressed="true"]')].map(e => Number(e.dataset.c))
      return pressed.join() !== String(i) || (shown.length > 0 && shown.join() !== String(i)) || rows.some(r => r !== i) || mislabelled
    }, i)
    if (wrong) page.fail(`option ${i} shows the wrong content`)
  }
  if (slug === 'linea') {
    await page.click('.ply')
    await page.waitForFunction(() => document.querySelector('video').currentTime > 0.3, null, { timeout: 8000 }).catch(() => page.fail('video does not play'))
  }
  await page.close()
}

/** The opening changes by itself, stops with the button, and stays still for reduced motion. */
async function rotation() {
  const shown = page => page.evaluate(() => document.querySelector('.world.on').dataset.w)
  const page = await open('/pt/', [1440, 780])
  await page.waitForFunction(() => document.querySelector('.world.on').dataset.w === '1', null, { timeout: 8000 }).catch(() => page.fail('rotation does not start'))
  await page.click('.pp')
  const at = await shown(page)
  const calm = await open('/pt/', [1440, 780], { reducedMotion: 'reduce' })
  await page.waitForTimeout(6000)
  if ((await shown(page)) !== at) page.fail('pause button does not stop the rotation')
  if ((await shown(calm)) !== '0') calm.fail('rotates with reduced motion')
  await page.hover('.strip a:nth-child(4)')
  if ((await shown(page)) !== '3') page.fail('pointing at a project does not show it')
  await Promise.all([page.close(), calm.close()])
}

/** Without JavaScript the pages can still be read and followed. */
async function noScript() {
  const page = await open('/pt/', [1440, 780], { javaScriptEnabled: false })
  if (!(await page.locator('h1').isVisible()) || !(await page.locator('.scene .on img').first().isVisible())) page.fail('opening is empty without JavaScript')
  if (await page.locator('.pp').isVisible()) page.fail('rotation button shows without JavaScript')
  await page.goto(`${base}/pt/work/linea/`)
  if (!(await page.locator('video').getAttribute('controls').then(v => v !== null))) page.fail('video has no controls without JavaScript')
  await page.close()
}

const jobs = [
  ...pages.flatMap(path => sizes.map(size => () => layout('pt', path, size))),
  ...pages.flatMap(path => [[1440, 780], [360, 640]].map(size => () => layout('en', path, size))),
  () => navigation('pt', [1440, 780]),
  () => navigation('en', [1440, 780]),
  () => navigation('pt', [390, 780]),
  ...slugs.flatMap(slug => [() => examples(slug, [1440, 780]), () => examples(slug, [390, 780])]),
  rotation,
  noScript,
]
const total = jobs.length
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job().catch(e => problems.push(e.message.replace(/\s+/g, ' ')))
  }),
)
await browser.close()
console.log(problems.length ? `${[...new Set(problems)].join('\n')}\n\n${problems.length} problems` : `${total} checks passed`)
process.exitCode = problems.length ? 1 : 0
