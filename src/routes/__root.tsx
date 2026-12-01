import { HeadContent, Link, Outlet, Scripts, createRootRoute, useMatch } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { GetAppBar } from '#/components/get-app-bar'
import { SiteFooter } from '#/components/site-footer'
import { SiteHeader } from '#/components/site-header'
import { useI18n, useLocale } from '#/i18n'
import { useRevealOnScroll } from '#/lib/motion'
import { SITE_NAME } from '#/lib/site'
import appCss from '../styles.css?url'

const UMAMI_URL = import.meta.env.VITE_UMAMI_URL?.trim().replace(/\/+$/, '')
const UMAMI_WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim()

export const Route = createRootRoute({
  head: () => {
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f7f4ee' },
        { name: 'apple-itunes-app', content: 'app-id=1370790950' },
        { title: SITE_NAME },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: '/favicon.ico?v=3', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.png?v=3', type: 'image/png', sizes: '96x96' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=2' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      scripts:
        UMAMI_URL && UMAMI_WEBSITE_ID
          ? [{ src: `${UMAMI_URL}/script.js`, defer: true, 'data-website-id': UMAMI_WEBSITE_ID }]
          : [],
    }
  },
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  const locale = useLocale()
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  useRevealOnScroll()
  /** The preview draws its own full-screen layout without the site header and footer. */
  const immersive = useMatch({ from: '/{-$locale}/preview', shouldThrow: false })
  if (immersive) {
    return (
      <main id="main">
        <Outlet />
      </main>
    )
  }
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <GetAppBar />
    </div>
  )
}

function NotFound() {
  const { t, params } = useI18n()
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <img src="/splash-logo.png" alt="" width={64} height={66} className="h-16 w-auto" />
      <h1 className="mt-8 font-serif text-4xl tracking-tight text-ink">{t.notFound.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{t.notFound.body}</p>
      <Link
        to="/{-$locale}"
        params={params}
        className="mt-10 inline-flex h-13 w-full max-w-xs items-center justify-center rounded-xl bg-brand text-lg font-semibold text-white transition hover:bg-brand-deep"
      >
        {t.notFound.goHome}
      </Link>
    </section>
  )
}
