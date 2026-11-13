import { Link, createFileRoute } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import { ArrowRight, Bird, MessageCircle } from 'lucide-react'
import { DownloadCta } from '#/components/download-cta'
import { Faq } from '#/components/faq'
import { FeatureTour } from '#/components/feature-tour'
import type { TourStep } from '#/components/feature-tour'
import { FeedStrip } from '#/components/feed-strip'
import { HeroVideo } from '#/components/hero-video'
import { Section, SectionHeader } from '#/components/section'
import { StoreButtons } from '#/components/store-buttons'
import { WorshipBand } from '#/components/worship-band'
import { Rich, format, getMessages, useI18n } from '#/i18n'
import { resolveLocale } from '#/i18n/config'
import { COUNTRIES, DOVE_QUESTIONS, SNAPSHOT_DATE, STATS } from '#/lib/community'
import { useCountUp } from '#/lib/motion'
import { CONTACT_EMAIL, pageHead } from '#/lib/site'

export const Route = createFileRoute('/{-$locale}/')({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale)
    const t = getMessages(locale)
    return pageHead({ title: t.meta.homeTitle, description: t.meta.description, path: '/', locale })
  },
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <Watching />
      <Features />
      <Doves />
      <Safety />
      <WorshipBand />
      <Story />
      <Questions />
      <DownloadCta />
    </>
  )
}

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

function Hero() {
  const { t, monthYear } = useI18n()
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
        <div className="lg:col-span-7">
          <h1 data-reveal suppressHydrationWarning className="font-serif text-display-sm text-ink sm:text-display">
            <Rich text={t.home.heroTitle} emClassName="text-brand-deep" />
          </h1>
          <p data-reveal suppressHydrationWarning style={delay(100)} className="mt-6 max-w-xl text-xl leading-9 text-ink-soft">
            {t.home.heroBody}
          </p>
          <div data-reveal suppressHydrationWarning style={delay(200)}>
            <StoreButtons className="mt-8" />
          </div>
          <dl
            data-reveal suppressHydrationWarning
            style={delay(300)}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:mt-12 sm:grid-cols-4 sm:pt-8"
          >
            {STATS.map((stat) => (
              <Stat key={stat.key} value={stat.value} plus={stat.plus} compact={stat.compact} label={t.stats[stat.key]} />
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">{format(t.common.asOf, { date: monthYear(SNAPSHOT_DATE) })}</p>
        </div>
        <div data-reveal suppressHydrationWarning style={delay(150)} className="flex justify-center lg:col-span-5">
          <div className="relative">
            <FanCard id={1081} side="left" />
            <FanCard id={1969} side="right" />
            <div className="relative">
              <HeroVideo
                src="/screens/hero-for-you.mp4"
                poster="/screens/hero-for-you-poster.jpg"
                label={t.home.heroVideoLabel}
                caption={t.home.heroVideoCaption}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({
  value,
  label,
  plus,
  compact: useCompact,
}: {
  value: number
  label: string
  plus?: boolean
  compact?: boolean
}) {
  const { number, compact } = useI18n()
  const formatValue = (n: number) => {
    const text = useCompact ? compact(n) : number(Math.round(n))
    return plus ? `${text}+` : text
  }
  const { ref, display } = useCountUp(value, formatValue)
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-serif text-2xl text-ink tabular-nums sm:text-heading">
          <span className="sr-only">{formatValue(value)}</span>
          <span ref={ref} aria-hidden>
            {display}
          </span>
        </span>
        <span className="mt-1 block text-base text-muted">{label}</span>
      </dd>
    </div>
  )
}

/** A real video cover tucked behind the hero phone. It fans out when the hero comes into view. */
function FanCard({ id, side }: { id: number; side: 'left' | 'right' }) {
  const placement =
    side === 'left'
      ? 'right-1/2 -translate-x-[22%] -rotate-[7deg]'
      : 'left-1/2 translate-x-[22%] rotate-[6deg]'
  return (
    <img
      src={`/feed/${id}.jpg`}
      alt=""
      aria-hidden
      width={360}
      height={640}
      decoding="async"
      className={`fan-card absolute top-[12%] hidden aspect-[9/16] w-[200px] rounded-3xl object-cover shadow-[0_24px_50px_-20px_rgba(26,31,36,0.5)] xl:block ${placement}`}
    />
  )
}

function Watching() {
  const { t } = useI18n()
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader title={<Rich text={t.home.watchingTitle} />} intro={t.home.watchingIntro} />
      </div>
      <div className="mt-12">
        <FeedStrip />
      </div>
    </section>
  )
}

const TOUR_IMAGES = ['/screens/prayer.jpg', '/screens/testimony.jpg', '/screens/doves.jpg', '/screens/featured.jpg']

function Features() {
  const { t } = useI18n()
  const steps: TourStep[] = t.home.tour.map((step, index) => ({
    src: TOUR_IMAGES[index],
    alt: step.alt,
    label: step.label,
    title: step.title,
    body: step.body,
    verse: step.verse ? { text: step.verse, ref: step.verseRef } : undefined,
  }))
  return (
    <Section id="features">
      <SectionHeader title={<Rich text={t.home.featuresTitle} />} intro={t.home.featuresIntro} />
      <div className="mt-12">
        <FeatureTour steps={steps} />
      </div>
      <div className="mt-16 sm:mt-20">
        <h3 data-reveal suppressHydrationWarning className="font-serif text-heading text-ink">
          {t.home.alsoTitle}
        </h3>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.moreFeatures.map((feature, index) => (
            <li key={feature.title} data-reveal suppressHydrationWarning style={delay((index % 3) * 100)} className="border-t border-line py-6">
              <h4 className="text-lg font-semibold text-ink">{feature.title}</h4>
              <p className="mt-2 text-lg leading-8 text-ink-soft">{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/** Doves are real posts, so they stay in the language they were written in. */
function Doves() {
  const { t, number } = useI18n()
  const items = [...DOVE_QUESTIONS, ...DOVE_QUESTIONS]
  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tone="dark" title={<Rich text={t.home.dovesTitle} />} intro={t.home.dovesIntro} />
      </div>
      <div className="group relative mt-12 overflow-hidden motion-reduce:overflow-x-auto">
        <ul className="flex w-max animate-strip-reverse group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {items.map((dove, index) => {
            const duplicate = index >= DOVE_QUESTIONS.length
            return (
              <li
                key={`${dove.text}-${index}`}
                aria-hidden={duplicate || undefined}
                className="mr-4 flex w-[300px] shrink-0 flex-col justify-between rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/10 sm:w-[340px]"
              >
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-white/60">
                    <Bird aria-hidden className="size-4" />
                    {t.home.doveLabel}
                  </p>
                  <p lang="en" className="mt-4 font-serif text-xl leading-snug text-white">
                    {dove.text}
                  </p>
                </div>
                <p className="mt-6 inline-flex items-center gap-2 text-base text-white/70">
                  <MessageCircle aria-hidden className="size-4" />
                  {format(t.common.replies, { count: number(dove.replies) })}
                </p>
              </li>
            )
          })}
        </ul>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink to-transparent sm:w-20" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink to-transparent sm:w-20" />
      </div>
    </section>
  )
}

function Safety() {
  const { t } = useI18n()
  return (
    <Section id="safety">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div data-reveal suppressHydrationWarning className="lg:col-span-5">
          <h2 className="font-serif text-title-sm text-ink sm:text-title">
            <Rich text={t.home.safetyTitle} />
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-ink-soft">{t.home.safetyIntro}</p>
          <blockquote className="mt-10 max-w-md border-l-2 border-brand pl-5">
            <p className="font-serif text-xl leading-8 text-ink italic">“{t.home.safetyVerse}”</p>
            <footer className="mt-2 text-base text-muted">{t.home.safetyVerseRef}</footer>
          </blockquote>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {t.home.safety.map((item, index) => (
            <li
              key={item.title}
              data-reveal suppressHydrationWarning
              style={delay(index * 120)}
              className="grid grid-cols-[2.5rem_1fr] border-t border-line py-6 first:border-t-0 first:pt-0"
            >
              <span className="text-lg font-semibold text-muted tabular-nums">{index + 1}</span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-lg leading-8 text-ink-soft">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function Story() {
  const { t, params } = useI18n()
  return (
    <Section divider={false}>
      <div data-reveal suppressHydrationWarning className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <h2 className="font-serif text-title-sm text-ink sm:text-title lg:col-span-6">
          <Rich text={t.home.storyTitle} />
        </h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="max-w-xl text-lg leading-8 text-ink-soft">{t.home.storyBody}</p>
          <Link
            to="/{-$locale}/about"
            params={params}
            className="group mt-5 inline-flex items-center gap-2 text-lg font-semibold text-brand-deep"
          >
            {t.common.readOurStory}
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </Section>
  )
}

const emailLink = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand-deep underline underline-offset-4">
    {CONTACT_EMAIL}
  </a>
)

function Questions() {
  const { t, number } = useI18n()
  const items = t.home.faq.map((item) => ({
    q: item.q,
    a: <Rich text={item.a} values={{ email: emailLink, count: number(COUNTRIES) }} />,
  }))
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 data-reveal suppressHydrationWarning className="font-serif text-title-sm text-ink sm:text-title">
            {t.home.questionsTitle}
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-8 text-ink-soft">
            <Rich text={t.home.questionsIntro} values={{ email: emailLink }} />
          </p>
        </div>
        <div className="lg:col-span-7">
          <Faq items={items} />
        </div>
      </div>
    </Section>
  )
}
