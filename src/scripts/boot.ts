import { decideMotion, readEnv } from './capability'
import { enterFull, onFirstInteraction } from './boot-core'
import type { SceneApi } from './scene/scene'

let stops: (() => void)[] = []
let generation = 0
let interacted = false
let cancelWait: (() => void) | null = null
let scene: SceneApi | null = null
const INTERACTIONS = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll']

/** The particle scene starts on its own right after load: the hero is alive from the first second. */
async function startScene(gen: number) {
  const [{ createScene }, { startCursor }] = await Promise.all([import('./scene/scene'), import('./cursor')])
  if (gen !== generation) return
  const canvas = document.getElementById('scene') as HTMLCanvasElement | null
  if (canvas) {
    scene = createScene(canvas, { count: window.innerWidth < 768 ? 3500 : 7000 })
    stops.push(() => scene?.destroy())
    document.documentElement.classList.add('scene-ready')
  }
  stops.push(startCursor())
}

/** Scroll choreography (Lenis + ScrollTrigger) is heavier and only matters once the visitor moves. */
async function startMotion(gen: number) {
  const { initMotion } = await import('./motion')
  if (gen !== generation) return
  stops.push(initMotion(scene))
}

function afterLoad(cb: () => void) {
  const idle = (fn: () => void) =>
    window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 1200 }) : window.setTimeout(fn, 150)
  if (document.readyState === 'complete') idle(cb)
  else window.addEventListener('load', () => idle(cb), { once: true })
}

function onPageLoad() {
  const gen = ++generation
  const root = document.documentElement
  root.dataset.motion = 'lite'
  if (decideMotion(readEnv()) !== 'full') return
  const sceneReady = new Promise<void>(resolve => afterLoad(() => void enterFull(root, () => startScene(gen)).then(resolve)))
  const motion = () => {
    interacted = true
    void sceneReady.then(() => {
      if (gen === generation && root.dataset.motion === 'full') void startMotion(gen)
    })
  }
  if (interacted) motion()
  else cancelWait = onFirstInteraction(window, INTERACTIONS, motion)
}

document.addEventListener('astro:page-load', onPageLoad)
document.addEventListener('astro:before-swap', () => {
  generation++
  cancelWait?.()
  cancelWait = null
  for (const stop of stops) stop()
  stops = []
  scene = null
})
