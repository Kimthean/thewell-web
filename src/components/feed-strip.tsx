import { useState } from 'react'
import { Heart, MessageCircle, Play } from 'lucide-react'
import { format, useI18n } from '#/i18n'
import { FEED_STRIP, FEED_STRIP_VIDEOS } from '#/lib/community'
import type { FeedItem } from '#/lib/community'

export function FeedStrip() {
  const items = [...FEED_STRIP, ...FEED_STRIP]
  return (
    <div className="group relative overflow-hidden motion-reduce:overflow-x-auto">
      <ul className="flex w-max animate-strip group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((item, index) => (
          <StripCard key={`${item.id}-${index}`} item={item} duplicate={index >= FEED_STRIP.length} />
        ))}
      </ul>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper to-transparent sm:w-20" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper to-transparent sm:w-20" />
    </div>
  )
}

/** On devices with a mouse, cards that have a clip play it while hovered. */
function StripCard({ item, duplicate }: { item: FeedItem; duplicate: boolean }) {
  const { t, compact } = useI18n()
  const hasVideo = FEED_STRIP_VIDEOS.has(item.id)
  const [hovered, setHovered] = useState(false)

  const onEnter = () => {
    if (!hasVideo) return
    if (!window.matchMedia('(hover: hover)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setHovered(true)
  }

  return (
    <li
      aria-hidden={duplicate || undefined}
      onMouseEnter={onEnter}
      onMouseLeave={() => setHovered(false)}
      className="relative mr-4 h-[300px] w-[170px] shrink-0 overflow-hidden rounded-2xl bg-ink transition-transform duration-300 hover:-translate-y-1 sm:h-[356px] sm:w-[200px]"
    >
      <img
        src={`/feed/${item.id}.jpg`}
        alt={duplicate ? '' : format(t.common.videoBy, { username: item.username })}
        width={360}
        height={640}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      {hovered ? (
        <video
          src={`/feed-video/${item.id}.mp4`}
          poster={`/feed-video/${item.id}.jpg`}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {hasVideo && !hovered ? (
        <span
          aria-hidden
          className="absolute top-3 right-3 hidden size-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm [@media(hover:hover)]:flex"
        >
          <Play className="size-4 fill-white" />
        </span>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pt-12 pb-3 text-white">
        <p className="truncate text-sm font-semibold">@{item.username}</p>
        <p className="mt-1 flex items-center gap-3 text-sm text-white/90">
          <span className="inline-flex items-center gap-1">
            <Heart aria-hidden className="size-4 fill-white" />
            {compact(item.likes)}
            <span className="sr-only">{t.common.reactions}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle aria-hidden className="size-4" />
            {item.comments}
            <span className="sr-only">{t.common.comments}</span>
          </span>
        </p>
      </div>
    </li>
  )
}
