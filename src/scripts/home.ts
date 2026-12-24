// Home page: the opening changes project by itself, and the bar follows the section on screen.
const site = document.querySelector<HTMLElement>('.site')!
const open = site.querySelector<HTMLElement>('.open')!
const work = site.querySelector<HTMLElement>('.work')!
const strip = [...site.querySelectorAll<HTMLElement>('.strip a')]
const bar = [...site.querySelectorAll<HTMLElement>('.bar a:not(.tk)')]
const toggle = site.querySelector<HTMLButtonElement>('.pp')!
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

const EACH = 4600
/** `?i=2` opens on the third project and stays there. */
const fixed = new URLSearchParams(location.search).get('i')
let current = 0
let held = false
let off = calm || fixed !== null
let left = EACH
let last = performance.now()

function pick(i: number) {
  if (i === current || !strip[i]) return
  const previous = current
  current = i
  left = EACH
  site.classList.add('moved')
  site.style.setProperty('--pg', '0')
  for (const el of site.querySelectorAll<HTMLElement>('[data-w]')) {
    el.classList.toggle('was', Number(el.dataset.w) === previous)
    el.classList.toggle('on', Number(el.dataset.w) === i)
  }
}
function paint() {
  site.classList.toggle('off', off)
  toggle.setAttribute('aria-label', (off ? toggle.dataset.play : toggle.dataset.stop) ?? '')
}
toggle.hidden = false
toggle.addEventListener('click', () => {
  off = !off
  paint()
})
setInterval(() => {
  const now = performance.now()
  const passed = Math.min(now - last, 400)
  last = now
  if (off || held || document.hidden || scrollY > innerHeight * 0.45) return
  left -= passed
  site.style.setProperty('--pg', String(1 - left / EACH))
  if (left <= 0) pick((current + 1) % strip.length)
}, 100)

// Pointing at a project, or reaching it with the keyboard, shows it and holds the rotation.
strip.forEach((a, i) => {
  const hold = () => {
    held = true
    pick(i)
  }
  const release = () => (held = false)
  a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && hold())
  a.addEventListener('pointerleave', release)
  a.addEventListener('focus', () => a.matches(':focus-visible') && hold())
  a.addEventListener('blur', release)
})

const sections = new IntersectionObserver(
  entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      const at = (target as HTMLElement).dataset.p
      bar.forEach((a, i) => (String(i) === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
      if (at === undefined) continue
      site.dataset.sec = at
      const tab = bar[Number(at)]
      tab?.parentElement?.scrollTo({ left: tab.offsetLeft - 60, behavior: calm ? 'auto' : 'smooth' })
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
)
for (const el of [open, ...site.querySelectorAll('[data-p]')]) sections.observe(el)

// The bar shows up once it touches the top. --gy is where the drawing starts on phones: right below the buttons.
const stick = () => site.classList.toggle('stuck', work.getBoundingClientRect().top <= 1)
const fit = () => {
  const actions = open.querySelector('.say .act')!.getBoundingClientRect()
  open.style.setProperty('--gy', `${Math.round(actions.bottom - open.getBoundingClientRect().top)}px`)
}
addEventListener('scroll', stick, { passive: true })
addEventListener('resize', () => {
  fit()
  stick()
})
document.fonts.ready.then(fit)
fit()
stick()

if (!calm) {
  const about = site.querySelector<HTMLElement>('.sb')!
  about.classList.add('pre')
  new IntersectionObserver(
    ([entry], io) => {
      if (!entry.isIntersecting) return
      about.classList.add('go')
      about.classList.remove('pre')
      io.disconnect()
    },
    { rootMargin: '0px 0px -25% 0px' },
  ).observe(about)

  open.addEventListener('pointermove', e => {
    const box = open.getBoundingClientRect()
    open.style.setProperty('--mx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    open.style.setProperty('--my', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
  })
}
paint()
if (fixed !== null) pick(Number(fixed))

export {}
