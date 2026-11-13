import { Outlet, createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { DEFAULT_LOCALE, isLocale } from '#/i18n/config'

export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params, location }) => {
    if (params.locale === undefined) return
    if (params.locale === DEFAULT_LOCALE) {
      const rest = location.pathname.slice(`/${DEFAULT_LOCALE}`.length) || '/'
      throw redirect({ href: `${rest}${location.searchStr}${location.hash ? `#${location.hash}` : ''}`, statusCode: 301 })
    }
    if (!isLocale(params.locale)) throw notFound()
  },
  component: Outlet,
})
