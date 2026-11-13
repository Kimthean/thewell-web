import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { LanguageList, LanguageMenu } from '#/components/language-menu'
import { Logo } from '#/components/logo'
import { useI18n } from '#/i18n'

const NAV = [
  { key: 'features', to: '/{-$locale}', hash: 'features' },
  { key: 'safety', to: '/{-$locale}', hash: 'safety' },
  { key: 'ourStory', to: '/{-$locale}/about', hash: undefined },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { t, params } = useI18n()

  useEffect(() => setOpen(false), [location.href])

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur"
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.common.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              params={params}
              hash={item.hash}
              className="rounded-md px-3 py-2 text-base text-ink-soft transition-colors hover:text-ink"
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <LanguageMenu />
          <Link
            to="/{-$locale}"
            params={params}
            hash="download"
            className="ml-2 inline-flex h-10 items-center rounded-lg bg-brand px-4 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            {t.common.download}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.common.closeMenu : t.common.openMenu}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-ink md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-5 pb-6 md:hidden">
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  params={params}
                  hash={item.hash}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center text-lg text-ink"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/{-$locale}"
            params={params}
            hash="download"
            onClick={() => setOpen(false)}
            className="mt-2 flex h-13 items-center justify-center rounded-xl bg-brand text-lg font-semibold text-white"
          >
            {t.common.downloadTheApp}
          </Link>
          <LanguageList onSelect={() => setOpen(false)} />
        </nav>
      ) : null}
    </header>
  )
}
