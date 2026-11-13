import type { ReactNode } from 'react'

export function Section({
  id,
  children,
  className = '',
  divider = true,
}: {
  id?: string
  children: ReactNode
  className?: string
  divider?: boolean
}) {
  return (
    <section id={id} className={`${divider ? 'border-t border-line' : ''} py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

/** Title on the left 7 columns, optional intro on the right 5, sharing a baseline. */
export function SectionHeader({
  title,
  intro,
  tone = 'light',
}: {
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div data-reveal suppressHydrationWarning className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2
        className={`font-serif text-title-sm sm:text-title lg:col-span-7 ${
          dark ? 'text-white [&_em]:text-brand' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`max-w-md text-lg leading-8 lg:col-span-5 lg:justify-self-end ${
            dark ? 'text-white/75' : 'text-ink-soft'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
