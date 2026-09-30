import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'
import { SHAPES, type ShapeName } from './shapes'

export type Layout = { x: number; y?: number; scale: number; alpha: number }
export type SceneApi = {
  morphTo(shape: ShapeName, colorA: string, colorB: string, layout?: Partial<Layout>): void
  setLayout(layout: Partial<Layout>): void
  destroy(): void
}

const vertex = /* glsl */ `
  attribute vec3 target;
  attribute float rand;
  uniform float uMix;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  varying float vRand;

  float easeInOut(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }
  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  void main() {
    float delay = rand * 0.35;
    float m = easeInOut(clamp((uMix - delay) / 0.65, 0.0, 1.0));
    vec3 p = mix(position, target, m);
    float swirl = sin(m * 3.14159);
    p += vec3(
      sin(uTime * 0.6 + rand * 20.0),
      cos(uTime * 0.5 + rand * 17.0),
      sin(uTime * 0.4 + rand * 13.0)
    ) * (0.01 + swirl * 0.16);
    p.xz = rot(uTime * 0.06 + uPointer.x * 0.35) * p.xz;
    p.yz = rot(uPointer.y * 0.2) * p.yz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + rand * 0.9) / -mv.z;
    vRand = rand;
  }
`

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uAlpha;
  varying float vRand;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColorA, uColorB, step(0.7, vRand));
    gl_FragColor = vec4(col, a * a * uAlpha * (0.35 + 0.65 * vRand));
  }
`

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export function createScene(canvas: HTMLCanvasElement, opts: { count: number }): SceneApi {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  renderer.setPixelRatio(dpr)
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 0.1, 50)
  camera.position.z = 4.2

  const n = opts.count
  const geometry = new BufferGeometry()
  const start = SHAPES.hero(n, 11)
  geometry.setAttribute('position', new BufferAttribute(start.slice(), 3))
  geometry.setAttribute('target', new BufferAttribute(start.slice(), 3))
  const rand = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const h = Math.sin(i * 12.9898) * 43758.5453
    rand[i] = h - Math.floor(h)
  }
  geometry.setAttribute('rand', new BufferAttribute(rand, 1))

  const uniforms = {
    uMix: { value: 1 },
    uTime: { value: 0 },
    uSize: { value: 21 },
    uPixelRatio: { value: dpr },
    uPointer: { value: [0, 0] as [number, number] },
    uColorA: { value: new Color('#6f7dff') },
    uColorB: { value: new Color('#ffffff') },
    uAlpha: { value: 1 },
  }
  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const group = new Group()
  group.add(new Points(geometry, material))
  scene.add(group)

  // Animated state (current → goal), eased every frame.
  const wide = () => window.innerWidth >= 900
  const layout: Layout = { x: wide() ? 1.28 : 0, y: wide() ? 0.05 : 0.45, scale: wide() ? 0.92 : 0.8, alpha: wide() ? 0.85 : 0.5 }
  const goal: Layout = { ...layout }
  const colorGoalA = uniforms.uColorA.value.clone()
  const colorGoalB = uniforms.uColorB.value.clone()
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let mixFrom = 0
  let mixStart = -1
  const MIX_MS = 1700
  let current: ShapeName = 'hero'

  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(document.documentElement)

  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  let raf = 0
  let running = false
  let last = performance.now()
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    uniforms.uTime.value += dt
    if (mixStart >= 0) {
      const t = Math.min((now - mixStart) / MIX_MS, 1)
      uniforms.uMix.value = lerp(mixFrom, 1, t)
      if (t === 1) mixStart = -1
    }
    const k = 1 - Math.pow(0.001, dt)
    pointer.x = lerp(pointer.x, pointer.tx, k)
    pointer.y = lerp(pointer.y, pointer.ty, k)
    uniforms.uPointer.value = [pointer.x, pointer.y]
    layout.x = lerp(layout.x, goal.x, k * 0.6)
    layout.y = lerp(layout.y ?? 0, goal.y ?? 0, k * 0.6)
    layout.scale = lerp(layout.scale, goal.scale, k * 0.6)
    layout.alpha = lerp(layout.alpha, goal.alpha, k * 0.6)
    uniforms.uAlpha.value = layout.alpha
    uniforms.uColorA.value.lerp(colorGoalA, k * 0.5)
    uniforms.uColorB.value.lerp(colorGoalB, k * 0.5)
    group.position.set(layout.x, layout.y ?? 0, 0)
    group.scale.setScalar(layout.scale)
    renderer.render(scene, camera)
    // Idle when invisible and settled: nothing to draw.
    if (layout.alpha < 0.01 && goal.alpha === 0 && mixStart < 0) {
      running = false
      return
    }
    raf = requestAnimationFrame(frame)
  }
  function play() {
    if (running || document.hidden) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  function pause() {
    running = false
    cancelAnimationFrame(raf)
  }
  const onVisibility = () => (document.hidden ? pause() : play())
  document.addEventListener('visibilitychange', onVisibility)
  play()

  /** Freeze the in-flight interpolation as the new start, then aim at the next shape. */
  function morphTo(shape: ShapeName, colorA: string, colorB: string, next?: Partial<Layout>) {
    colorGoalA.set(colorA)
    colorGoalB.set(colorB)
    if (next) setLayout(next)
    if (shape === current) return
    current = shape
    const pos = geometry.getAttribute('position') as BufferAttribute
    const tgt = geometry.getAttribute('target') as BufferAttribute
    const m = uniforms.uMix.value
    for (let i = 0; i < n; i++) {
      const delay = rand[i] * 0.35
      const tt = Math.min(Math.max((m - delay) / 0.65, 0), 1)
      const e = tt < 0.5 ? 4 * tt * tt * tt : 1 - Math.pow(-2 * tt + 2, 3) / 2
      for (let c = 0; c < 3; c++) {
        const j = i * 3 + c
        ;(pos.array as Float32Array)[j] = lerp((pos.array as Float32Array)[j], (tgt.array as Float32Array)[j], e)
      }
    }
    ;(tgt.array as Float32Array).set(SHAPES[shape](n, 11))
    pos.needsUpdate = true
    tgt.needsUpdate = true
    uniforms.uMix.value = 0
    mixFrom = 0
    mixStart = performance.now()
    play()
  }

  function setLayout(next: Partial<Layout>) {
    Object.assign(goal, next)
    play()
  }

  function destroy() {
    pause()
    ro.disconnect()
    window.removeEventListener('pointermove', onPointer)
    document.removeEventListener('visibilitychange', onVisibility)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return { morphTo, setLayout, destroy }
}
