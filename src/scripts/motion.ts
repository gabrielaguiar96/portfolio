import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import type { SceneApi, Layout } from './scene/scene'
import type { ShapeName } from './scene/shapes'

type Look = { shape: ShapeName; bg: string; accent: string; accent2: string; layout: Partial<Layout> }

const BASE_BG = '#07080c'
const BASE_ACCENT = '#7c8cff'

/** Scroll choreography for html[data-motion=full]. Returns a cleanup for page swaps. */
export function initMotion(scene: SceneApi | null): () => void {
  gsap.registerPlugin(ScrollTrigger)
  const root = document.documentElement
  const wide = window.matchMedia('(min-width: 900px)').matches

  // If the page is sitting on an anchor (e.g. the first click that also started motion), remember it:
  // pin spacers created below push content down, so we re-align after they exist.
  const anchored = (() => {
    const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    if (!el) return null
    const top = el.getBoundingClientRect().top
    // On screen counts: sections near the page end (Contact) can never reach the very top.
    return top > -160 && top < window.innerHeight * 0.8 ? el : null
  })()

  const lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  // Pin spacers change the page height; Lenis must re-measure or it clamps scrolling at the old limit.
  const remeasure = () => lenis.resize()
  ScrollTrigger.addEventListener('refresh', remeasure)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Same-page anchors: one owner. Lenis' own anchor handling and the ClientRouter both reacted to the
  // click and could cancel each other, leaving the hash changed but the page unscrolled.
  const onAnchorClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]')
    if (!link) return
    const url = new URL(link.href, location.href)
    if (url.pathname !== location.pathname || !url.hash) return
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
    if (!target) return
    e.preventDefault()
    e.stopImmediatePropagation()
    history.pushState(history.state, '', url.hash)
    lenis.resize()
    lenis.scrollTo(target, { duration: 1.2, force: true })
  }
  document.addEventListener('click', onAnchorClick, { capture: true })


  const heroLook: Look = {
    shape: 'hero',
    bg: BASE_BG,
    accent: '#6f7dff',
    accent2: '#ffffff',
    layout: wide ? { x: 1.28, y: 0.05, scale: 0.92, alpha: 0.85 } : { x: 0, y: 0.45, scale: 0.8, alpha: 0.5 },
  }
  const outroLook: Look = { ...heroLook, layout: { x: 0, y: 0, scale: wide ? 1.7 : 1.2, alpha: 0.22 } }

  let active: Look | null = null
  const apply = (look: Look) => {
    if (active === look) return
    active = look
    gsap.to(root, { '--chapter-bg': look.bg, '--chapter': look.accent, duration: 1.1, ease: 'power2.out', overwrite: 'auto' })
    scene?.morphTo(look.shape, look.accent, look.accent2, look.layout)
  }

  const triggers: ScrollTrigger[] = []
  const hero = document.querySelector<HTMLElement>('.hero')
  if (hero) {
    root.style.setProperty('--chapter-bg', BASE_BG)
    root.style.setProperty('--chapter', BASE_ACCENT)
    triggers.push(ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom 45%', onToggle: s => s.isActive && apply(heroLook) }))
  }

  document.querySelectorAll<HTMLElement>('.chapter').forEach(chapter => {
    const d = chapter.dataset
    const look: Look = {
      shape: d.shape as ShapeName,
      bg: d.bg!,
      accent: d.accent!,
      accent2: d.accent2!,
      layout: wide ? { x: 0.8, y: 0, scale: 1.45, alpha: 0.5 } : { x: 0, y: 0.35, scale: 0.9, alpha: 0.22 },
    }
    triggers.push(ScrollTrigger.create({ trigger: chapter, start: 'top 55%', end: 'bottom 45%', onToggle: s => s.isActive && apply(look) }))

    // Pitch words rise in.
    const words = chapter.querySelectorAll('.pitch .w > span')
    gsap.from(words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.025, scrollTrigger: { trigger: chapter, start: 'top 70%' } })
    gsap.from(chapter.querySelectorAll('.meta, .name, .role, .metrics, .chips, .actions'), {
      y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: chapter, start: 'top 65%' },
    })

    // Mockup drifts against the scroll.
    const fig = chapter.querySelector('.mockup')
    if (fig) {
      gsap.fromTo(fig, { yPercent: 10, rotate: -1.5 }, { yPercent: -10, rotate: 0, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: true } })
    }

    // Multi-screen chapters cycle their screenshots while the chapter crosses the viewport.
    const shots = chapter.querySelectorAll<HTMLElement>('.shot')
    if (shots.length > 1) {
      const canPin = wide && chapter.offsetHeight <= window.innerHeight
      triggers.push(
        ScrollTrigger.create({
          trigger: chapter,
          start: canPin ? 'top top' : 'top 60%',
          end: canPin ? `+=${shots.length * 30}%` : 'bottom 40%',
          pin: canPin,
          onUpdate: s => {
            const idx = Math.min(shots.length - 1, Math.floor(s.progress * shots.length))
            shots.forEach((el, i) => el.classList.toggle('active', i === idx))
          },
        }),
      )
    }
  })

  const outro = document.querySelector<HTMLElement>('.also')
  if (outro) {
    triggers.push(ScrollTrigger.create({ trigger: outro, start: 'top 55%', endTrigger: 'body', end: 'bottom bottom', onToggle: s => s.isActive && apply(outroLook) }))
  }

  // Numbers count up the first time they appear.
  document.querySelectorAll<HTMLElement>('.metric-value').forEach(el => {
    const to = Number(el.dataset.to)
    const suffix = el.dataset.suffix ?? ''
    if (!Number.isFinite(to) || to === 0) return
    // Already on screen when motion starts (e.g. hero stats): keep the final value, no flash to 0.
    if (el.getBoundingClientRect().top < window.innerHeight) return
    const state = { v: 0 }
    el.textContent = `0${suffix}`
    gsap.to(state, {
      v: to,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => (el.textContent = `${Math.round(state.v)}${suffix}`),
      onComplete: () => (el.textContent = `${to}${suffix}`),
    })
  })

  // Section headings.
  document.querySelectorAll<HTMLElement>('.work-intro h2, .also h2, .about h2, .contact h2').forEach(h => {
    gsap.from(h, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } })
  })
  const reveal = (sel: string, vars: gsap.TweenVars) => document.querySelector(sel) && gsap.from(sel, vars)
  reveal('.also .card', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.also .grid', start: 'top 80%' } })
  reveal('.timeline li', { x: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '.timeline', start: 'top 80%' } })

  if (hero) apply(heroLook)
  ScrollTrigger.refresh()
  lenis.resize()
  if (anchored) lenis.scrollTo(anchored, { immediate: true, force: true })

  return () => {
    triggers.forEach(t => t.kill())
    ScrollTrigger.getAll().forEach(t => t.kill())
    document.removeEventListener('click', onAnchorClick, { capture: true })
    ScrollTrigger.removeEventListener('refresh', remeasure)
    gsap.killTweensOf(root)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
