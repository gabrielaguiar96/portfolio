import { describe, expect, it } from 'vitest'
import { SHAPES } from '../src/scripts/scene/shapes'

describe('shapes', () => {
  it('covers hero and every chapter shape', () => {
    expect(Object.keys(SHAPES).sort()).toEqual(['hero', 'network', 'orgchart', 'pitch', 'waves'])
  })
  for (const [name, gen] of Object.entries(SHAPES)) {
    it(`${name} yields n points in bounds, deterministic`, () => {
      const a = gen(2000, 7)
      const b = gen(2000, 7)
      expect(a.length).toBe(6000)
      expect(Array.from(a).every(v => Number.isFinite(v) && v >= -1 && v <= 1)).toBe(true)
      expect(a).toEqual(b)
    })
    it(`${name} is not degenerate`, () => {
      const a = gen(2000, 7)
      const xs = new Set(Array.from(a.filter((_, i) => i % 3 === 0)).map(v => v.toFixed(2)))
      expect(xs.size).toBeGreaterThan(40)
    })
  }
})
