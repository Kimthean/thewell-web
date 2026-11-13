import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { JoinSheet } from '#/components/feed/join-sheet'
import type { JoinSheetHandle } from '#/components/feed/join-sheet'
import { Slide } from '#/components/feed/slides'
import { Logo } from '#/components/logo'
import { StoreButtons } from '#/components/store-buttons'
import { Rich, format, useI18n } from '#/i18n'
import { SNAPSHOT_DATE } from '#/lib/community'
import type { FeedPost } from '#/lib/feed'
import { SITE_URL } from '#/lib/site'

export function ImmersiveFeed({ posts }: { posts: FeedPost[] }) {
  const { t, params, monthYear } = useI18n()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<Array<HTMLElement | null>>([])
  const sheetRef = useRef<JoinSheetHandle>(null)
  const [active, setActive] = useState(0)
  const [muted, setMuted] = useState(true)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { root: scrollerRef.current, threshold: 0.6 },
    )
    slideRefs.current.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback(
    (index: number) => {
      const target = slideRefs.current[Math.max(0, Math.min(posts.length - 1, index))]
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    },
    [posts.length],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('dialog, input, textarea')) return
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault()
        goTo(active + 1)
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        goTo(active - 1)
      } else if (e.key === 'm') {
        setMuted((m) => !m)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, goTo])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(id)
  }, [toast])

  const share = async () => {
    const data = { title: 'theWell', text: t.preview.shareText, url: SITE_URL }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
      await navigator.clipboard.writeText(SITE_URL)
      setToast(t.preview.linkCopied)
    } catch {
      // Closing the share sheet is not an error.
    }
  }

  const actions = { join: (r: Parameters<JoinSheetHandle['open']>[0]) => sheetRef.current?.open(r), share }

  return (
    <div className="relative h-dvh bg-paper">
      {/* Phones: slim bar over the feed, like the app's top tabs */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-black/40 to-transparent px-4 pt-3 pb-6 sm:hidden">
        <span className="pointer-events-auto rounded-full bg-white/90 px-3 py-1.5 backdrop-blur">
          <Logo />
        </span>
        <button
          type="button"
          onClick={() => actions.join('app')}
          className="pointer-events-auto inline-flex h-11 items-center rounded-full bg-white px-5 text-base font-semibold text-ink"
        >
          {t.common.getTheApp}
        </button>
      </div>

      {/* Desktop: about panel on the left */}
      <aside className="fixed top-0 left-0 z-20 hidden h-dvh w-[max(16rem,calc((100vw-30rem)/2-4rem))] flex-col justify-between p-8 xl:flex">
        <div>
          <Logo />
          <p className="mt-8 max-w-xs font-serif text-heading text-ink">
            <Rich text={t.preview.tagline} />
          </p>
          <p className="mt-4 max-w-xs text-lg leading-8 text-ink-soft">
            {t.preview.sideIntro}
          </p>
          <StoreButtons className="mt-8 max-w-xs flex-col" />
        </div>
        <nav aria-label={t.preview.more} className="flex flex-wrap gap-x-5 gap-y-2 text-base text-ink-soft">
          <Link to="/{-$locale}/about" params={params} className="hover:text-ink">
            {t.nav.ourStory}
          </Link>
          <a href="/privacy" className="hover:text-ink">
            {t.preview.privacy}
          </a>
          <a href="/terms" className="hover:text-ink">
            {t.preview.terms}
          </a>
        </nav>
      </aside>

      {/* Desktop: QR and feed controls on the right */}
      <aside className="fixed top-0 right-0 z-20 hidden h-dvh flex-col items-end justify-between p-8 sm:flex">
        <div className="hidden w-52 rounded-3xl border border-line bg-card p-5 text-center lg:block">
          <img src="/get-the-app-qr.svg" alt={t.common.qrAlt} width={168} height={168} className="mx-auto size-40" />
          <p className="mt-4 text-base font-semibold text-ink">{t.preview.scanTitle}</p>
          <p className="mt-1 text-sm text-muted">{t.common.freeOnPhones}</p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={t.preview.previousPost}
            className="inline-flex size-12 items-center justify-center rounded-full bg-ink/[0.06] text-ink transition-colors hover:bg-ink/10 disabled:opacity-30"
          >
            <ChevronUp className="size-6" />
          </button>
          <span className="text-sm font-semibold text-ink-soft tabular-nums" aria-live="polite">
            {active + 1} / {posts.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === posts.length - 1}
            aria-label={t.preview.nextPost}
            className="inline-flex size-12 items-center justify-center rounded-full bg-ink/[0.06] text-ink transition-colors hover:bg-ink/10 disabled:opacity-30"
          >
            <ChevronDown className="size-6" />
          </button>
        </div>
        <p className="max-w-52 text-right text-sm text-muted">
          {format(t.preview.snapshotNote, { date: monthYear(SNAPSHOT_DATE) })}
        </p>
      </aside>

      <div
        ref={scrollerRef}
        className="h-dvh snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post, index) => (
          <section
            key={index}
            ref={(node) => {
              slideRefs.current[index] = node
            }}
            data-index={index}
            aria-label={format(t.preview.postPosition, { current: index + 1, total: posts.length })}
            className="flex h-dvh snap-start snap-always items-center justify-center sm:py-6"
          >
            <Slide
              post={post}
              active={index === active}
              near={Math.abs(index - active) <= 1}
              muted={muted}
              onToggleMuted={() => setMuted((m) => !m)}
              onNext={() => goTo(index + 1)}
              actions={actions}
            />
          </section>
        ))}
      </div>

      {toast ? (
        <p
          role="status"
          className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-base font-semibold text-white"
        >
          {toast}
        </p>
      ) : null}

      <JoinSheet ref={sheetRef} />
    </div>
  )
}
