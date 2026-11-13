import { useEffect, useRef, useState } from 'react'
import { Rich, useI18n } from '#/i18n'
import { COUNTRIES } from '#/lib/community'

const CLIPS = [1969, 1081, 1005, 1517]

/**
 * Edge-to-edge row of real worship clips with one line over it.
 * Clips only download once the band is near the screen, and pause when it scrolls away.
 */
export function WorshipBand() {
  const { t, number } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setNear(true)
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || still) return
    el.querySelectorAll('video').forEach((video) => {
      if (visible) void video.play().catch(() => {})
      else video.pause()
    })
  }, [visible, near, still])

  return (
    <section ref={ref} aria-labelledby="worship-band-title" className="relative overflow-hidden bg-ink">
      <div className="grid h-[480px] grid-cols-2 sm:h-[480px] sm:grid-cols-3 lg:h-[560px] lg:grid-cols-4">
        {CLIPS.map((id, index) => (
          <div
            key={id}
            className={`relative h-full overflow-hidden ${index === 2 ? 'hidden sm:block' : ''} ${
              index === 3 ? 'hidden lg:block' : ''
            }`}
          >
            {near && !still ? (
              <video
                src={`/feed-video/${id}.mp4`}
                poster={`/feed-video/${id}.jpg`}
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={`/feed-video/${id}.jpg`}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
      <div className="absolute inset-x-0 bottom-0">
        <div data-reveal suppressHydrationWarning className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14">
          <h2 id="worship-band-title" className="max-w-3xl font-serif text-title-sm text-white sm:text-title">
            <Rich text={t.home.worshipTitle} values={{ count: number(COUNTRIES) }} />
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-white/85">
            {t.home.worshipBody}
          </p>
        </div>
      </div>
    </section>
  )
}
