/** Same languages as the app picker (BePerk-RN `APP_LANGUAGES`), with names in their own script. */
export const LOCALES = [
  { code: 'en', label: 'English', intl: 'en-US', og: 'en_US' },
  { code: 'es', label: 'Español', intl: 'es-ES', og: 'es_ES' },
  { code: 'fr', label: 'Français', intl: 'fr-FR', og: 'fr_FR' },
  { code: 'pt', label: 'Português', intl: 'pt-BR', og: 'pt_BR' },
  { code: 'de', label: 'Deutsch', intl: 'de-DE', og: 'de_DE' },
  { code: 'it', label: 'Italiano', intl: 'it-IT', og: 'it_IT' },
  { code: 'tl', label: 'Tagalog', intl: 'fil-PH', og: 'tl_PH' },
  { code: 'zh', label: '中文', intl: 'zh-CN', og: 'zh_CN' },
  { code: 'km', label: 'ភាសាខ្មែរ', intl: 'km-KH', og: 'km_KH' },
] as const

/**
 * Chrome ships without Khmer number/date data and falls back to English, while Node formats in
 * Khmer. That mismatch breaks hydration, so Khmer formats numbers with Western digits (as the app
 * does) and months from this list on both sides.
 */
const KHMER_MONTHS = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
]

export function numberLocale(locale: Locale): string {
  return locale === 'km' ? 'en-US' : localeInfo(locale).intl
}

export function formatMonthYear(locale: Locale, date: Date): string {
  if (locale === 'km') return `${KHMER_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
  return new Intl.DateTimeFormat(localeInfo(locale).intl, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export type Locale = (typeof LOCALES)[number]['code']

export const DEFAULT_LOCALE: Locale = 'en'

const CODES = new Set<string>(LOCALES.map((l) => l.code))

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && CODES.has(value)
}

/** Reads the optional `{-$locale}` URL segment. English has no prefix. */
export function resolveLocale(param: string | undefined): Locale {
  return isLocale(param) ? param : DEFAULT_LOCALE
}

/** The value to pass as the `locale` route param: `undefined` for English so URLs stay unprefixed. */
export function localeParam(locale: Locale): Locale | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale
}

export function localeInfo(locale: Locale) {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[0]
}

/** Path for a locale, e.g. ('fr', '/about') → '/fr/about', ('en', '/') → '/'. */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}
