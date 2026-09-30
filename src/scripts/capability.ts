export type Env = { reducedMotion: boolean; webgl: boolean; cores?: number; memory?: number; saveData?: boolean }
export type MotionMode = 'full' | 'lite'

/** Full cinematic mode only when the device can afford it and the person has not asked for less motion. */
export function decideMotion(e: Env): MotionMode {
  if (e.reducedMotion || !e.webgl || e.saveData) return 'lite'
  if (e.cores !== undefined && e.cores <= 4) return 'lite'
  if (e.memory !== undefined && e.memory <= 4) return 'lite'
  return 'full'
}

type GLLike = { getExtension(name: string): { loseContext(): void } | null }
type CanvasLike = { getContext(type: string): unknown }

/** Checks WebGL support and immediately releases the probe context (browsers cap live contexts). */
export function probeWebGL(makeCanvas: () => CanvasLike): boolean {
  try {
    const canvas = makeCanvas()
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as GLLike | null
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

let cachedWebGL: boolean | undefined

export function readEnv(): Env {
  cachedWebGL ??= probeWebGL(() => document.createElement('canvas'))
  const webgl = cachedWebGL
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return {
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    webgl,
    cores: nav.hardwareConcurrency,
    memory: nav.deviceMemory,
    saveData: nav.connection?.saveData,
  }
}
