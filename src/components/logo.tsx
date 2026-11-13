import { Link } from '@tanstack/react-router'
import { useI18n } from '#/i18n'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t, params } = useI18n()
  return (
    <Link to="/{-$locale}" params={params} className="inline-flex items-center gap-2 rounded-md" aria-label={t.common.homeLabel}>
      <img src="/splash-logo.png" alt="" width={28} height={29} className="h-7 w-auto" />
      <span
        className={`text-[22px] font-semibold tracking-tight ${
          tone === 'light' ? 'text-white' : 'text-ink'
        }`}
      >
        theWell
      </span>
    </Link>
  )
}
