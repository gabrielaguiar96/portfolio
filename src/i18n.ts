export const LANGS = ['en', 'pt'] as const
export type Lang = (typeof LANGS)[number]
export type Localized<T = string> = { en: T; pt: T }

export const isLang = (x: string): x is Lang => (LANGS as readonly string[]).includes(x)
export const t = <T>(v: Localized<T>, lang: Lang): T => v[lang]
export const altLang = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en')
export const htmlLang = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en')

export function href(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `/${lang}/${clean}/` : `/${lang}/`
}

export function pickLang(navLanguages: readonly string[]): Lang {
  for (const l of navLanguages) {
    const base = l.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}
