import type { ImageMetadata } from 'astro'
import type { Lang } from '../i18n'
import type { Screen } from './types'

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/screens/**/*.{png,webp}', { eager: true })

/** Resolves a content screen (optionally per language) to its bundled image. */
export function screenImage(screen: Screen, lang: Lang): ImageMetadata {
  const key = screen.localized ? `${screen.src}-${lang}` : screen.src
  const mod = images[`../assets/screens/${key}.png`] ?? images[`../assets/screens/${key}.webp`]
  if (!mod) throw new Error(`Missing screen ${key}`)
  return mod.default
}
