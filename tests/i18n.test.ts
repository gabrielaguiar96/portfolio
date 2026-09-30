import { describe, expect, it } from 'vitest'
import { altLang, href, isLang, pickLang, t } from '../src/i18n'

describe('i18n', () => {
  it('validates langs', () => {
    expect(isLang('en')).toBe(true)
    expect(isLang('pt')).toBe(true)
    expect(isLang('de')).toBe(false)
  })
  it('picks localized value', () => {
    expect(t({ en: 'Hi', pt: 'Oi' }, 'pt')).toBe('Oi')
  })
  it('swaps lang', () => {
    expect(altLang('en')).toBe('pt')
    expect(altLang('pt')).toBe('en')
  })
  it('builds paths with trailing slash', () => {
    expect(href('en')).toBe('/en/')
    expect(href('pt', 'work/linea')).toBe('/pt/work/linea/')
    expect(href('pt', '/work/linea/')).toBe('/pt/work/linea/')
  })
  it('picks browser language with EN fallback', () => {
    expect(pickLang(['pt-BR', 'en-US'])).toBe('pt')
    expect(pickLang(['fr-FR'])).toBe('en')
    expect(pickLang([])).toBe('en')
  })
})
