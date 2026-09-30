const channel = (c: number) => {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}
const rgb = (hex: string) => {
  const n = Number.parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const
}
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}
const toHex = (v: number) => Math.round(v).toString(16).padStart(2, '0')

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** The accent, darkened just enough for white button text to meet WCAG AA (4.5:1). */
export function buttonColor(accent: string): string {
  const [r, g, b] = rgb(accent)
  for (let k = 1; k >= 0.3; k -= 0.02) {
    const hex = `#${toHex(r * k)}${toHex(g * k)}${toHex(b * k)}`
    if (contrastRatio('#ffffff', hex) >= 4.5) return hex
  }
  return '#000000'
}
