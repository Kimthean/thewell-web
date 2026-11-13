import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { useI18n } from '#/i18n'
import { LOCALES, localeInfo, localeParam } from '#/i18n/config'

/** Link to the current page in another language. */
function LanguageLink({
  code,
  className,
  onSelect,
}: {
  code: (typeof LOCALES)[number]['code']
  className: string
  onSelect?: () => void
}) {
  const { locale } = useI18n()
  const info = localeInfo(code)
  const current = code === locale
  return (
    <Link
      to="."
      params={(prev) => ({ ...prev, locale: localeParam(code) })}
      hrefLang={code}
      lang={code}
      aria-current={current ? 'true' : undefined}
      onClick={onSelect}
      className={className}
    >
      <span className="flex-1">{info.label}</span>
      {current ? <Check aria-hidden className="size-4 text-brand-deep" /> : null}
    </Link>
  )
}

/** Desktop header: globe button that opens a list of languages. */
export function LanguageMenu() {
  const { locale, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="language-list"
        aria-label={`${t.common.language}: ${localeInfo(locale).label}`}
        className="inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-base text-ink-soft transition-colors hover:text-ink"
      >
        <Globe aria-hidden className="size-[18px]" />
        {localeInfo(locale).label}
        <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <ul
          id="language-list"
          className="absolute top-full right-0 mt-2 w-52 rounded-xl border border-line bg-card p-1.5 shadow-[0_18px_40px_-18px_rgba(26,31,36,0.35)]"
        >
          {LOCALES.map((l) => (
            <li key={l.code}>
              <LanguageLink
                code={l.code}
                onSelect={() => setOpen(false)}
                className="flex h-11 items-center gap-2 rounded-lg px-3 text-base text-ink transition-colors hover:bg-paper"
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/** Mobile menu: every language as a large tap target. */
export function LanguageList({ onSelect }: { onSelect: () => void }) {
  const { t } = useI18n()
  return (
    <div className="mt-6">
      <p className="flex items-center gap-2 text-sm font-semibold text-muted">
        <Globe aria-hidden className="size-4" />
        {t.common.language}
      </p>
      <ul className="mt-2 grid grid-cols-2 gap-x-4">
        {LOCALES.map((l) => (
          <li key={l.code}>
            <LanguageLink
              code={l.code}
              onSelect={onSelect}
              className="flex h-12 items-center gap-2 text-lg text-ink"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
