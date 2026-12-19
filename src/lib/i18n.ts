import type { Localized } from '../content/schema'

export type Lang = 'en' | 'ta'

export type LocalizedText = Localized | { en: string; ta: string | null }

export function tx(value: LocalizedText, lang: Lang): string {
  if (lang === 'ta' && value.ta) return value.ta
  return value.en
}
