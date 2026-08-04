import type { Locale } from '../i18n'
import type { LegalBundle, LegalDoc, LegalSlug } from './types'
import { de } from './de'
import { en } from './en'
import { es } from './es'
import { fr } from './fr'
import { pt } from './pt'
import { ru } from './ru'

export * from './types'

export const legalByLocale: Record<Locale, LegalBundle> = { pt, en, es, fr, de, ru }

export function getLegalChrome(locale: Locale) {
  return legalByLocale[locale].chrome
}

export function getLegalDoc(locale: Locale, slug: string): LegalDoc | null {
  const docs = legalByLocale[locale].docs
  return (docs as Record<string, LegalDoc>)[slug] ?? null
}

export type { LegalBundle, LegalDoc, LegalSlug }
