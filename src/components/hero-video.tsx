import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { PhoneFrame } from '#/components/phone-mockup'
import { useI18n } from '#/i18n'

export function HeroVideo({
  src,
  poster,
  label,
  caption,
}: {
  src: string
  poster: string
  label: string
  caption: string
}) {
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    video.play().catch(() => setPlaying(false))
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }

  return (
    <figure className="flex flex-col items-center">
      <PhoneFrame className="w-[264px] sm:w-[310px] xl:w-[330px]">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
      </PhoneFrame>
      <figcaption className="mt-4 flex items-center gap-3 text-base text-muted">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 font-medium text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
        >
          {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          {playing ? t.common.pause : t.common.play}
        </button>
        {caption}
      </figcaption>
    </figure>
  )
}
