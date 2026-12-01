import { Link } from '@tanstack/react-router'
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { Logo } from '#/components/logo'
import { useI18n } from '#/i18n'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '#/lib/site'
import type { SocialNetwork } from '#/lib/site'

const SOCIAL_ICONS: Record<SocialNetwork, IconType> = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  facebook: FaFacebook,
}

const linkClass = 'text-white/65 transition-colors hover:text-white'

export function SiteFooter() {
  const { t, params } = useI18n()
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Logo tone="light" />
            <p className="mt-4 leading-7 text-white/65">
              {t.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:grid-cols-3">
            <nav aria-label={t.footer.app}>
              <h2 className="text-base font-semibold text-white">{t.footer.app}</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/{-$locale}" params={params} hash="features" className={linkClass}>
                    {t.nav.features}
                  </Link>
                </li>
                <li>
                  <Link to="/{-$locale}" params={params} hash="safety" className={linkClass}>
                    {t.nav.safety}
                  </Link>
                </li>
                <li>
                  <Link to="/{-$locale}" params={params} hash="download" className={linkClass}>
                    {t.common.download}
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className="text-base font-semibold text-white">{t.footer.about}</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/{-$locale}/about" params={params} className={linkClass}>
                    {t.nav.ourStory}
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                    {t.footer.contactUs}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">{t.footer.legal}</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="/privacy" className={linkClass}>
                    {t.footer.privacy}
                  </a>
                </li>
                <li>
                  <a href="/terms" className={linkClass}>
                    {t.footer.terms}
                  </a>
                </li>
                <li>
                  <a href="/csae-detection-and-prevention" className={linkClass}>
                    {t.footer.childSafety}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-white/50">© {new Date().getFullYear()} theWell</p>
          <ul className="flex gap-1" aria-label={t.footer.social}>
            {SOCIAL_LINKS.map(({ network, label, href }) => {
              const Icon = SOCIAL_ICONS[network]
              return (
                <li key={network}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-md text-white/60 transition-colors hover:text-white"
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </footer>
  )
}
