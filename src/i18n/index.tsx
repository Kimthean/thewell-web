import { Fragment } from 'react'
import type { ReactNode } from 'react'
import { useParams } from '@tanstack/react-router'
import { formatMonthYear, localeParam, numberLocale, resolveLocale } from '#/i18n/config'
import type { Locale } from '#/i18n/config'
import de from '#/i18n/messages/de'
import en from '#/i18n/messages/en'
import type { Messages } from '#/i18n/messages/en'
import es from '#/i18n/messages/es'
import fr from '#/i18n/messages/fr'
import it from '#/i18n/messages/it'
import km from '#/i18n/messages/km'
import pt from '#/i18n/messages/pt'
import tl from '#/i18n/messages/tl'
import zh from '#/i18n/messages/zh'

const MESSAGES: Record<Locale, Messages> = { en, es, fr, pt, de, it, tl, zh, km }

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale]
}

/** Current locale from the optional `{-$locale}` URL segment. */
export function useLocale(): Locale {
  const params = useParams({ strict: false })
  return resolveLocale(params.locale)
}

export function useI18n() {
  const locale = useLocale()
  const intl = numberLocale(locale)
  return {
    locale,
    t: MESSAGES[locale],
    /** Pass as `params` on links to `/{-$locale}/…` routes to stay in the current language. */
    params: { locale: localeParam(locale) },
    number: (n: number) => new Intl.NumberFormat(intl).format(n),
    compact: (n: number) =>
      new Intl.NumberFormat(intl, { notation: 'compact', maximumFractionDigits: 1 }).format(n),
    monthYear: (date: Date) => formatMonthYear(locale, date),
  }
}

/** Replaces `{name}` placeholders in a plain string. */
export function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}

const TOKENS = /(<em>[\s\S]*?<\/em>|\{\w+\})/g

/** Renders `<em>…</em>` as emphasis and `{name}` placeholders as values or elements. */
export function Rich({
  text,
  values = {},
  emClassName,
}: {
  text: string
  values?: Record<string, ReactNode>
  emClassName?: string
}) {
  const parts = text.split(TOKENS).filter(Boolean)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('<em>')) {
          const inner = part.slice(4, -5)
          return (
            <em key={index} className={emClassName}>
              <Rich text={inner} values={values} />
            </em>
          )
        }
        const placeholder = part.match(/^\{(\w+)\}$/)
        if (placeholder && placeholder[1] in values) {
          return <Fragment key={index}>{values[placeholder[1]]}</Fragment>
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
