import { describe, expect, it } from 'vitest'
import { decideMotion } from '../src/scripts/capability'

const base = { reducedMotion: false, webgl: true, cores: 8, memory: 8, saveData: false }
describe('decideMotion', () => {
  it('full on capable device', () => expect(decideMotion(base)).toBe('full'))
  it('lite with reduced motion', () => expect(decideMotion({ ...base, reducedMotion: true })).toBe('lite'))
  it('lite without webgl', () => expect(decideMotion({ ...base, webgl: false })).toBe('lite'))
  it('lite on weak cpu', () => expect(decideMotion({ ...base, cores: 4 })).toBe('lite'))
  it('lite on low memory', () => expect(decideMotion({ ...base, memory: 4 })).toBe('lite'))
  it('lite on save-data', () => expect(decideMotion({ ...base, saveData: true })).toBe('lite'))
  it('unknown cores/memory does not block', () => expect(decideMotion({ reducedMotion: false, webgl: true })).toBe('full'))
})
