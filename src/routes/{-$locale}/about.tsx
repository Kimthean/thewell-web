import { createFileRoute } from '@tanstack/react-router'
import { DownloadCta } from '#/components/download-cta'
import { Section } from '#/components/section'
import { Rich, getMessages, useI18n } from '#/i18n'
import { resolveLocale } from '#/i18n/config'
import { CONTACT_EMAIL, pageHead } from '#/lib/site'

export const Route = createFileRoute('/{-$locale}/about')({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale)
    const t = getMessages(locale)
    return pageHead({ title: t.meta.aboutTitle, description: t.meta.aboutDescription, path: '/about', locale })
  },
  component: AboutPage,
})

function AboutPage() {
  const { t } = useI18n()
  return (
    <>
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-8">
            <p className="text-lg font-semibold text-brand-deep">{t.about.eyebrow}</p>
            <h1 className="mt-4 font-serif text-display-sm text-ink sm:text-display">
              <Rich text={t.about.title} />
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-9 text-ink-soft">{t.about.intro}</p>
          </div>
          <blockquote className="self-end border-l-2 border-line pl-6 lg:col-span-4">
            <p className="font-serif text-heading text-ink italic">“{t.about.verse}”</p>
            <footer className="mt-3 text-base text-muted">{t.about.verseRef}</footer>
          </blockquote>
        </div>
      </section>

      <Section>
        <ol>
          {t.about.chapters.map((chapter) => (
            <li
              key={chapter.year}
              className="grid gap-4 border-t border-line py-12 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-8"
            >
              <p className="font-serif text-figure text-ink tabular-nums lg:col-span-4">{chapter.year}</p>
              <div className="max-w-2xl lg:col-span-7 lg:col-start-6">
                <h2 className="font-serif text-heading text-ink">{chapter.title}</h2>
                <div className="mt-4 space-y-4 text-lg leading-8 text-ink-soft">
                  {chapter.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <h2 className="max-w-3xl font-serif text-title-sm text-ink sm:text-title">
          <Rich text={t.about.missionTitle} />
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
          <Rich
            text={t.about.missionBody}
            values={{
              email: (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-brand-deep underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              ),
            }}
          />
        </p>
        <ul className="mt-12 grid gap-x-8 md:grid-cols-3">
          {t.about.pillars.map((pillar) => (
            <li key={pillar.label} className="border-t border-ink pt-6 pb-8">
              <h3 className="text-lg font-semibold text-ink">{pillar.label}</h3>
              <p className="mt-2 text-lg leading-8 text-ink-soft">{pillar.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <DownloadCta />
    </>
  )
}
