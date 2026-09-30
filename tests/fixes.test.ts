import { describe, expect, it, vi } from 'vitest'
import { buttonColor, contrastRatio } from '../src/scripts/color'
import { probeWebGL } from '../src/scripts/capability'
import { enterFull } from '../src/scripts/boot-core'
import { featured, bySlug } from '../src/content/projects'

describe('button contrast', () => {
  it('white text on every project button meets AA (4.5:1)', () => {
    for (const p of featured) expect(contrastRatio('#ffffff', buttonColor(p.palette.accent)), p.slug).toBeGreaterThanOrEqual(4.5)
  })
})

describe('webgl probe', () => {
  it('releases the probe context after checking', () => {
    const loseContext = vi.fn()
    const gl = { getExtension: (n: string) => (n === 'WEBGL_lose_context' ? { loseContext } : null) }
    expect(probeWebGL(() => ({ getContext: () => gl }))).toBe(true)
    expect(loseContext).toHaveBeenCalledOnce()
  })
  it('reports false when no context', () => {
    expect(probeWebGL(() => ({ getContext: () => null }))).toBe(false)
  })
})

describe('enterFull', () => {
  it('marks full only after start succeeds', async () => {
    const root = { dataset: { motion: 'lite' } as Record<string, string> }
    let seen = ''
    await enterFull(root, async () => { seen = root.dataset.motion })
    expect(seen).toBe('lite')
    expect(root.dataset.motion).toBe('full')
  })
  it('falls back to lite when start fails', async () => {
    const root = { dataset: { motion: 'lite' } as Record<string, string> }
    await enterFull(root, async () => { throw new Error('chunk load failed') })
    expect(root.dataset.motion).toBe('lite')
  })
})

describe('screens', () => {
  it('does not ship company pay-equity screen', () => {
    expect(JSON.stringify(bySlug('moveup-people')?.screens)).not.toMatch(/compensation/)
  })
})

describe('onFirstInteraction', async () => {
  const { onFirstInteraction } = await import('../src/scripts/boot-core')
  it('fires once on the first matching event and then detaches', () => {
    const target = new EventTarget()
    let calls = 0
    onFirstInteraction(target, ['wheel', 'keydown'], () => calls++)
    target.dispatchEvent(new Event('keydown'))
    target.dispatchEvent(new Event('wheel'))
    expect(calls).toBe(1)
  })
  it('can be cancelled before any interaction', () => {
    const target = new EventTarget()
    let calls = 0
    const cancel = onFirstInteraction(target, ['wheel'], () => calls++)
    cancel()
    target.dispatchEvent(new Event('wheel'))
    expect(calls).toBe(0)
  })
})
