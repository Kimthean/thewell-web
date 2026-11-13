import { ArrowRight } from 'lucide-react'
import { StoreButtons } from '#/components/store-buttons'
import { Rich, useI18n } from '#/i18n'
import { GIVE_URL } from '#/lib/site'

export function DownloadCta({ id = 'download' }: { id?: string }) {
  const { t } = useI18n()
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-linear-to-br from-well-1 via-well-2 to-brand py-16 text-white sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 size-[520px] rounded-full bg-white/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div data-reveal suppressHydrationWarning className="lg:col-span-7">
          <h2 className="font-serif text-display-sm sm:text-display">
            <Rich text={t.home.ctaTitle} />
          </h2>
          <p className="mt-6 max-w-lg text-xl leading-9 text-white/85">
            {t.home.ctaBody}
          </p>
          <StoreButtons className="mt-8" />
          <a
            href={GIVE_URL}
            className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-white underline-offset-4 hover:underline"
          >
            {t.common.giveSupport}
            <ArrowRight aria-hidden className="size-5" />
          </a>
        </div>
        <div
          data-reveal suppressHydrationWarning
          style={{ '--reveal-delay': '150ms' } as React.CSSProperties}
          className="hidden lg:col-span-4 lg:col-start-9 lg:flex lg:justify-end"
        >
          <div className="flex items-center gap-5 rounded-3xl bg-white p-5 text-ink shadow-[0_30px_60px_-25px_rgba(1,36,51,0.6)]">
            <img src="/get-the-app-qr.svg" alt={t.common.qrAlt} width={128} height={128} className="size-32" />
            <p className="max-w-[9rem] text-base leading-6 font-semibold">
              {t.common.scanToGetApp}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
