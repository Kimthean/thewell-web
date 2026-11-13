import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronDown, Play, Volume2, VolumeX } from 'lucide-react'
import { CommentIcon, PrayIcon, ShareIcon, VerifiedBadge } from '#/components/feed/icons'
import type { JoinReason } from '#/components/feed/join-sheet'
import { StoreButtons } from '#/components/store-buttons'
import { Rich, format, useI18n } from '#/i18n'
import { COUNTRIES, PRAYERS_SENT } from '#/lib/community'
import type { FeedPost, VideoPost } from '#/lib/feed'
import { CONTACT_EMAIL } from '#/lib/site'

export type SlideActions = {
  join: (reason: JoinReason) => void
  share: () => void
}

/** Card that fills the screen on phones and becomes a 9:16 card on larger screens. */
const CARD =
  'relative h-full w-full overflow-hidden sm:h-[calc(100dvh-3rem)] sm:w-auto sm:aspect-[9/16] sm:rounded-3xl'

function Account({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-10 items-center justify-center rounded-full bg-white ring-1 ring-black/10">
        <img src="/splash-logo.png" alt="" width={22} height={23} className="h-[22px] w-auto" />
      </span>
      <span className={`flex items-center gap-1 text-base font-semibold ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        theWell
        <VerifiedBadge className="size-4" />
      </span>
    </div>
  )
}

function RailButton({
  label,
  count,
  onClick,
  children,
}: {
  label: string
  count?: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex flex-col items-center gap-1 text-white sm:text-ink"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-transparent transition-colors sm:bg-ink/[0.06] sm:hover:bg-ink/10">
        {children}
      </span>
      {count ? <span className="text-sm font-semibold drop-shadow sm:drop-shadow-none">{count}</span> : null}
    </button>
  )
}

function ActionRail({ post, actions }: { post: VideoPost; actions: SlideActions }) {
  const { t, compact, number } = useI18n()
  return (
    <div className="absolute right-2 bottom-28 z-10 flex flex-col gap-4 sm:static sm:right-auto sm:bottom-auto sm:self-end sm:pb-6">
      <RailButton label={format(t.preview.prayLabel, { count: number(post.prays) })} count={compact(post.prays)} onClick={() => actions.join('pray')}>
        <PrayIcon className="size-8 text-brand" />
      </RailButton>
      <RailButton label={format(t.preview.commentsLabel, { count: number(post.comments) })} count={number(post.comments)} onClick={() => actions.join('comment')}>
        <CommentIcon className="size-7" />
      </RailButton>
      <RailButton label={t.preview.shareLabel} count={t.preview.share} onClick={actions.share}>
        <ShareIcon className="size-7" />
      </RailButton>
    </div>
  )
}

function VideoSlide({
  post,
  active,
  near,
  muted,
  onToggleMuted,
  actions,
}: {
  post: VideoPost
  active: boolean
  near: boolean
  muted: boolean
  onToggleMuted: () => void
  actions: SlideActions
}) {
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!active) {
      video.pause()
      video.currentTime = 0
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPaused(true)
      return
    }
    video.play().then(
      () => setPaused(false),
      () => setPaused(true),
    )
  }, [active])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setPaused(false)
    } else {
      video.pause()
      setPaused(true)
    }
  }

  return (
    <div className="flex h-full items-end gap-4 sm:items-center">
      <div className={`${CARD} bg-black`}>
        <video
          ref={videoRef}
          src={`/feed-video/${post.id}.mp4`}
          poster={`/feed-video/${post.id}.jpg`}
          muted={muted}
          loop
          playsInline
          preload={near ? 'auto' : 'none'}
          aria-label={format(t.preview.videoLabel, { username: post.username, caption: post.caption })}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-cover"
        />
        {paused ? (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={t.preview.playVideo}
            className="absolute inset-0 m-auto flex size-20 items-center justify-center rounded-full bg-black/45 text-white"
          >
            <Play className="ml-1 size-9 fill-white" />
          </button>
        ) : null}
        <button
          type="button"
          onClick={onToggleMuted}
          className="absolute top-20 left-4 inline-flex h-10 items-center gap-2 rounded-full bg-black/45 px-4 text-sm font-semibold text-white backdrop-blur sm:top-4"
        >
          {muted ? <VolumeX aria-hidden className="size-4" /> : <Volume2 aria-hidden className="size-4" />}
          {muted ? t.preview.tapForSound : t.preview.soundOn}
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pt-24 pb-24 text-white sm:pb-6">
          <p className="flex items-center gap-1 text-base font-semibold">
            @{post.username}
            <VerifiedBadge className="size-4" />
          </p>
          <p lang="en" className="mt-1 max-w-[80%] text-base leading-snug text-white/90">{post.caption}</p>
        </div>
      </div>
      <ActionRail post={post} actions={actions} />
    </div>
  )
}

function InlineActions({
  prays,
  comments,
  actions,
}: {
  prays: number
  comments: number
  actions: SlideActions
}) {
  const { t, number } = useI18n()
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
      <button
        type="button"
        onClick={() => actions.join('pray')}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-deep px-5 text-lg font-semibold text-white"
      >
        <PrayIcon className="size-5" />
        {t.preview.pray}
      </button>
      <button
        type="button"
        onClick={() => actions.join('comment')}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-lg font-semibold text-ink"
      >
        <CommentIcon className="size-5" />
        {t.preview.reply}
      </button>
      <p className="w-full pt-2 text-base text-ink-soft">
        <Rich
          text={t.preview.prayedReplies}
          values={{
            prays: <strong className="font-semibold text-ink">{number(prays)}</strong>,
            replies: number(comments),
          }}
        />
      </p>
    </div>
  )
}

function TextCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`${CARD} flex flex-col justify-center px-6 pt-20 pb-10 sm:px-9 sm:pt-10 ${className}`}>
      {children}
    </div>
  )
}

function Pill({ children, className }: { children: string; className: string }) {
  return (
    <span className={`inline-flex self-start rounded-full px-3 py-1 text-base font-semibold ${className}`}>
      {children}
    </span>
  )
}

export function Slide({
  post,
  active,
  near,
  muted,
  onToggleMuted,
  onNext,
  actions,
}: {
  post: FeedPost
  active: boolean
  near: boolean
  muted: boolean
  onToggleMuted: () => void
  onNext: () => void
  actions: SlideActions
}) {
  const { t, number, params } = useI18n()
  switch (post.kind) {
    case 'video':
      return (
        <VideoSlide
          post={post}
          active={active}
          near={near}
          muted={muted}
          onToggleMuted={onToggleMuted}
          actions={actions}
        />
      )

    case 'intro':
      return (
        <TextCard className="bg-brand text-ink">
          <Account />
          <h1 className="mt-8 font-serif text-[2.6rem] leading-[1.04] tracking-[-0.02em] sm:text-[3.1rem]">
            <Rich text={t.preview.tagline} />
          </h1>
          <p className="mt-5 text-lg leading-8">
            {format(t.preview.introBody, { count: number(COUNTRIES) })}
          </p>
          <StoreButtons className="mt-8 flex-col" />
          <button
            type="button"
            onClick={onNext}
            className="mt-10 inline-flex items-center gap-2 self-start text-lg font-semibold"
          >
            <ChevronDown aria-hidden className="size-6 motion-safe:animate-bounce" />
            {t.preview.swipeToStart}
          </button>
        </TextCard>
      )

    case 'prayer':
      return (
        <TextCard className="bg-card text-ink sm:border sm:border-line">
          <Pill className="bg-[#efe6ff] text-[#6b3fc4]">{t.preview.prayerRequest}</Pill>
          <p lang="en" className="mt-6 text-[1.6rem] leading-[1.45]">{post.text}</p>
          <p className="mt-4 text-base text-muted">{t.preview.nameHidden}</p>
          <InlineActions prays={post.prays} comments={post.comments} actions={actions} />
          <p className="mt-8 rounded-2xl bg-paper p-5 text-lg leading-7 text-ink-soft">
            <strong className="block font-serif text-heading text-ink tabular-nums">
              {number(PRAYERS_SENT)}
            </strong>
            {t.preview.prayersSentNote}
          </p>
        </TextCard>
      )

    case 'testimony':
      return (
        <TextCard className="bg-card text-ink sm:border sm:border-line">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#f6d9c4] text-lg font-semibold text-[#8a4a1f]">
                {post.name[0]}
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-1 text-base font-semibold">
                  {post.name}
                  <VerifiedBadge className="size-4" />
                </span>
                <span className="text-sm text-muted">@{post.username}</span>
              </span>
            </div>
            <Pill className="bg-[#fde9d9] text-[#b4531a]">{t.preview.testimony}</Pill>
          </div>
          <p lang="en" className="mt-6 font-serif text-[1.75rem] leading-[1.35]">{post.text}</p>
          <InlineActions prays={post.prays} comments={post.comments} actions={actions} />
        </TextCard>
      )

    case 'dove':
      return (
        <TextCard className="bg-card text-ink sm:border sm:border-line">
          <Account />
          <Pill className="mt-6 bg-brand/15 text-brand-deep">{t.home.doveLabel}</Pill>
          <p lang="en" className="mt-5 font-serif text-[2.4rem] leading-[1.12] tracking-[-0.01em]">{post.text}</p>
          <p className="mt-5 text-lg leading-8 text-ink-soft">
            {t.preview.doveExplainer}
          </p>
          <InlineActions prays={post.prays} comments={post.comments} actions={actions} />
        </TextCard>
      )

    case 'safety':
      return (
        <TextCard className="bg-card text-ink sm:border sm:border-line">
          <Account />
          <h2 className="mt-8 font-serif text-[2.4rem] leading-[1.08] tracking-[-0.015em]">
            <Rich text={t.home.safetyTitle} />
          </h2>
          <ul className="mt-8 space-y-5 text-lg leading-7">
            {t.preview.safety.map((item) => (
              <li key={item.title}>
                <strong className="block font-semibold">{item.title}</strong>
                <span className="text-ink-soft">{item.body}</span>
              </li>
            ))}
          </ul>
        </TextCard>
      )

    case 'outro':
      return (
        <TextCard className="bg-brand text-ink">
          <Account />
          <h2 className="mt-8 font-serif text-[2.6rem] leading-[1.04] tracking-[-0.02em] sm:text-[3.1rem]">
            <Rich text={t.home.ctaTitle} />
          </h2>
          <p className="mt-5 text-lg leading-8">
            {t.home.ctaBody}
          </p>
          <StoreButtons className="mt-8 flex-col" />
          <nav aria-label={t.preview.more} className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-base font-semibold">
            <Link to="/{-$locale}/about" params={params} className="underline-offset-4 hover:underline">
              {t.nav.ourStory}
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:underline">
              {t.footer.contactUs}
            </a>
            <a href="/privacy" className="underline-offset-4 hover:underline">
              {t.preview.privacy}
            </a>
            <a href="/terms" className="underline-offset-4 hover:underline">
              {t.preview.terms}
            </a>
          </nav>
        </TextCard>
      )
  }
}
