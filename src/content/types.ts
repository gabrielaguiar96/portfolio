import type { Localized } from '../i18n'

export type Status = 'live' | 'internal' | 'beta' | 'open' | 'prototype'
export type SceneShape = 'network' | 'waves' | 'orgchart' | 'pitch'

export type Metric = {
  value: number
  suffix?: string
  label: Localized
  /** Replaces the number when a count would read as vanity (e.g. "thousands"). */
  display?: Localized
}

export type Palette = { bg: string; accent: string; accent2: string }
export type Link = { label: Localized; url: string }
/** `localized` screens exist as `<src>-en` / `<src>-pt`. */
export type Screen = { src: string; alt: Localized; localized?: boolean; /** Image already has its own window chrome. */ bare?: boolean }

export type ArchNode = { id: string; label: string; x: number; y: number }
export type Arch = { nodes: ArchNode[]; edges: [string, string][] }

export type Project = {
  slug: string
  name: string
  logo: string
  logoOnDark?: string
  status: Status
  period: Localized
  role: Localized
  pitch: Localized
  summary: Localized
  problem: Localized
  solution: Localized
  highlights: Localized<string[]>
  metrics: Metric[]
  stack: string[]
  integrations?: string[]
  palette: Palette
  shape: SceneShape
  /** External CTA. null = no public link yet (landing page coming / internal). */
  cta: Link | null
  comingSoon?: boolean
  screens: Screen[]
  /** Attribution required by the screens' licence. */
  credit?: Localized
  /** Short product recording (served from /public). */
  video?: { mp4: string; webm: string; poster: string; title: Localized; caption: Localized; credit: Localized }
  arch: Arch
}

export type SecondaryProject = {
  slug: string
  name: string
  status: Status
  pitch: Localized
  stack: string[]
  url?: string
  accent: string
}
