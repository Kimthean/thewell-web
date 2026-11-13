import { DEFAULT_LOCALE, LOCALES, localeInfo, localizedPath } from '#/i18n/config'
import type { Locale } from '#/i18n/config'

export const SITE_NAME = 'theWell'

export const SITE_URL = (
  process.env.SITE_URL?.trim() ||
  import.meta.env.VITE_SITE_URL?.trim() ||
  'https://www.thewell.space'
).replace(/\/+$/, '')

export const SITE_DESCRIPTION =
  'theWell is a faith-centered social app. Share your faith, pray for one another, and grow closer to God with believers around the world.'

export const CONTACT_EMAIL = 'contactthewell@thewell.space'

export const APP_STORE_URL = 'https://apps.apple.com/app/id1370790950'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.beperk.app'

export const GIVE_URL = 'https://links.thewell.space/give'

export const PRIVACY_URL =
  'https://beperk-app.nyc3.cdn.digitaloceanspaces.com/privacy.pdf'
export const TERMS_URL =
  'https://beperk-app.nyc3.cdn.digitaloceanspaces.com/terms.pdf'

export type SocialNetwork = 'instagram' | 'tiktok' | 'youtube' | 'facebook'

// Placeholder URLs. Replace with the real theWell accounts.
export const SOCIAL_LINKS: Array<{ network: SocialNetwork; label: string; href: string }> = [
  { network: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
  { network: 'tiktok', label: 'TikTok', href: 'https://tiktok.com/' },
  { network: 'youtube', label: 'YouTube', href: 'https://youtube.com/' },
  { network: 'facebook', label: 'Facebook', href: 'https://facebook.com/' },
]

export function pageHead({
  title,
  description = SITE_DESCRIPTION,
  path = '/',
  locale = DEFAULT_LOCALE,
}: {
  title: string
  description?: string
  path?: string
  locale?: Locale
}) {
  const url = `${SITE_URL}${localizedPath(locale, path)}`
  const image = `${SITE_URL}/icon.png`
  const alternates = LOCALES.map((l) => ({
    rel: 'alternate',
    hrefLang: l.code,
    href: `${SITE_URL}${localizedPath(l.code, path)}`,
  }))
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: localeInfo(locale).og },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    links: [
      { rel: 'canonical', href: url },
      ...alternates,
      { rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}${path}` },
    ],
  }
}
