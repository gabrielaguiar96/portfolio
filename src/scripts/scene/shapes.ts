import type { SceneShape } from '../../content/types'

export type ShapeName = SceneShape | 'hero'
type Gen = (n: number, seed?: number) => Float32Array

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (v: number) => (v < -1 ? -1 : v > 1 ? 1 : v)

function build(n: number, seed: number, point: (i: number, rnd: () => number) => [number, number, number]) {
  const rnd = mulberry32(seed)
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const [x, y, z] = point(i, rnd)
    out[i * 3] = clamp(x)
    out[i * 3 + 1] = clamp(y)
    out[i * 3 + 2] = clamp(z)
  }
  return out
}

const gauss = (rnd: () => number) => {
  const u = Math.max(rnd(), 1e-9)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd())
}

/** Constellation sphere. */
const hero: Gen = (n, seed = 1) =>
  build(n, seed, (i, rnd) => {
    const golden = Math.PI * (3 - Math.sqrt(5))
    const y = 1 - (i / Math.max(n - 1, 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = golden * i
    const rad = 0.82 + gauss(rnd) * 0.05
    return [Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad]
  })

/** Clinics around a hub, connected by spokes. */
const network: Gen = (n, seed = 2) => {
  const k = 14
  const nodes = Array.from({ length: k }, (_, i) => {
    const a = (i / k) * Math.PI * 2
    const r = i % 2 ? 0.62 : 0.8
    return [Math.cos(a) * r, Math.sin(a) * r * 0.62, Math.sin(a * 2) * 0.12] as const
  })
  return build(n, seed, (i, rnd) => {
    const roll = rnd()
    const node = nodes[i % k]
    if (roll < 0.5) return [node[0] + gauss(rnd) * 0.035, node[1] + gauss(rnd) * 0.035, node[2] + gauss(rnd) * 0.035]
    if (roll < 0.85) {
      const t = rnd()
      return [node[0] * t + gauss(rnd) * 0.006, node[1] * t + gauss(rnd) * 0.006, node[2] * t]
    }
    return [gauss(rnd) * 0.07, gauss(rnd) * 0.07, gauss(rnd) * 0.07]
  })
}

/** Three lyric lines with a bright playback focus. */
const waves: Gen = (n, seed = 3) =>
  build(n, seed, (i, rnd) => {
    if (rnd() < 0.14) return [0.38 + gauss(rnd) * 0.045, gauss(rnd) * 0.045, gauss(rnd) * 0.045]
    const line = i % 3
    const x = -0.9 + rnd() * 1.8
    const y = 0.36 - line * 0.36 + Math.sin(x * 5 + line * 1.7) * 0.035 + gauss(rnd) * 0.008
    return [x, y, gauss(rnd) * 0.03]
  })

/** 1 → 3 → 9 org tree with orthogonal connectors. */
const orgchart: Gen = (n, seed = 4) => {
  const level1 = [-0.6, 0, 0.6]
  const level2 = Array.from({ length: 9 }, (_, i) => -0.88 + (i * 1.76) / 8)
  const nodes: [number, number][] = [[0, 0.7], ...level1.map(x => [x, 0.12] as [number, number]), ...level2.map(x => [x, -0.52] as [number, number])]
  const segments: [number, number, number, number][] = []
  segments.push([0, 0.7, 0, 0.42], [-0.6, 0.42, 0.6, 0.42])
  for (const x of level1) segments.push([x, 0.42, x, 0.12], [x, 0.12, x, -0.2])
  for (let g = 0; g < 3; g++) {
    const kids = level2.slice(g * 3, g * 3 + 3)
    segments.push([kids[0], -0.2, kids[2], -0.2])
    for (const x of kids) segments.push([x, -0.2, x, -0.52])
  }
  return build(n, seed, (i, rnd) => {
    if (rnd() < 0.45) {
      const [x, y] = nodes[i % nodes.length]
      const s = i % nodes.length === 0 ? 0.09 : 0.06
      return [x + (rnd() - 0.5) * s * 2, y + (rnd() - 0.5) * s * 1.2, gauss(rnd) * 0.02]
    }
    const [x1, y1, x2, y2] = segments[i % segments.length]
    const t = rnd()
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, gauss(rnd) * 0.008]
  })
}

/** Football pitch seen in perspective. */
const pitch: Gen = (n, seed = 5) => {
  const W = 0.92
  const H = 0.6
  const segs: [number, number, number, number][] = [
    [-W, -H, W, -H], [-W, H, W, H], [-W, -H, -W, H], [W, -H, W, H], [0, -H, 0, H],
    [-W, -0.3, -0.68, -0.3], [-0.68, -0.3, -0.68, 0.3], [-0.68, 0.3, -W, 0.3],
    [W, -0.3, 0.68, -0.3], [0.68, -0.3, 0.68, 0.3], [0.68, 0.3, W, 0.3],
  ]
  const tilt = (62 * Math.PI) / 180
  return build(n, seed, (i, rnd) => {
    let x: number
    let z: number
    if (i % 5 === 0) {
      const a = rnd() * Math.PI * 2
      x = Math.cos(a) * 0.17
      z = Math.sin(a) * 0.17
    } else {
      const [x1, z1, x2, z2] = segs[i % segs.length]
      const t = rnd()
      x = x1 + (x2 - x1) * t
      z = z1 + (z2 - z1) * t
    }
    x += gauss(rnd) * 0.006
    z += gauss(rnd) * 0.006
    return [x, -z * Math.cos(tilt) * 0.9 - 0.05, z * Math.sin(tilt) * 0.9]
  })
}

export const SHAPES: Record<ShapeName, Gen> = { hero, network, waves, orgchart, pitch }
