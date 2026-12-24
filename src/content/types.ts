import type { Localized } from '../i18n'

/** Two lines of a headline, broken by hand. */
export type Lines = [string, string]
/** Label/value pairs: `['15', 'units including HQ']`. */
export type Pair = [string, string]

export type HomeText = {
  audience: string
  /** End of the sentence "I build software for…". */
  who: Lines
  line: string
  title: Lines
  beforeLabel: string
  before: string
  builtLabel: string
  built: string
  numbers: Pair[]
  /** Label of the optional second button (`Project.code`). */
  code?: string
  /** May contain HTML (links to credits). */
  note?: string
}

export type Step = { title: string; text: string; alt?: string }
/** What every interactive example has; each project adds its own fields. */
export type DemoBase = { title: Lines; text: string; prompt: string; options: string[]; note: string }

export type PageText<D, X> = {
  title: Lines
  intro: string
  /** One label for each item of `Project.links`. */
  links: string[]
  /** Shown instead of the buttons when there is no public link. */
  access?: string
  shotAlt: string
  facts: Pair[]
  beforeTitle: string
  before: string
  nowTitle: string
  now: string
  numbers: Pair[]
  stepsTitle: string
  steps: Step[]
  /** May contain HTML (links to credits). */
  note?: string
  demo: DemoBase & D
  moreTitle: string
  more: { title: string; text: string }[]
} & X

export type Project<D = object, X = object> = {
  slug: string
  name: string
  /** Background and light accent of the project's world. */
  color: string
  tint: string
  /** Width of each step, in twelfths of the row. */
  columns: number[]
  links: { url: string; github?: boolean }[]
  code?: string
  status: Localized
  home: Localized<HomeText>
  page: Localized<PageText<D, X>>
}

export type EvuliDemo = { headers: string[]; blocked: string; results: string[] }
export type MoveupDemo = { questions: string[]; answers: string[] }
export type LeaoDemo = { stages: string[]; dataLabel: string; checks: { sentence: string; data: string; passes: boolean; verdict: string; reason: string }[] }
export type LineaDemo = { captions: string[] }
export type XoneDemo = { before: string; now: string; change: string; changes: string; fixes: { before: string; beforeText: string; now: string; nowText: string; prs: number[] }[] }
export type XoneExtra = {
  tests: { title: string; items: { label: string; tested: boolean }[]; tested: string; notTested: string }
  mergedTitle: string
  release: { name: string; date: string; items: string[]; link: string }
}

export type About = {
  title: Lines
  paragraphs: string[]
  cv: string
  careerTitle: string
  photoAlt: string
  career: { role: string; where: string; note: string }[]
  alsoTitle: string
  game: { name: string; status: string; text: string; menuAlt: string; matchAlt: string }
  also: { name: string; status: string; text: string }[]
}
