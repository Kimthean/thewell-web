import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { PhoneFrame, SCREEN_HEIGHT, SCREEN_WIDTH } from '#/components/phone-mockup'

export type TourStep = {
  src: string
  alt: string
  label: string
  title: string
  body: string
  verse?: { text: string; ref: string }
}

const DESKTOP_QUERY = '(min-width: 64rem)'
const HEADER_HEIGHT = 64
const AUTO_ADVANCE_MS = 7000

/**
 * Desktop: the phone and list stay pinned while the page scrolls; scrolling
 * through the section opens each feature in turn and switches the screen.
 * Phones: a tap opens a feature; otherwise it moves on every few seconds.
 */
export function FeatureTour({ steps }: { steps: TourStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [desktop, setDesktop] = useState(false)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY)
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!desktop) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const track = trackRef.current
        if (!track) return
        const rect = track.getBoundingClientRect()
        const scrollable = rect.height - (window.innerHeight - HEADER_HEIGHT)
        const progress = scrollable > 0 ? (HEADER_HEIGHT - rect.top) / scrollable : 0
        const index = Math.floor(Math.min(0.999, Math.max(0, progress)) * steps.length)
        setActive(index)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [desktop, steps.length])

  useEffect(() => {
    if (desktop || !auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), AUTO_ADVANCE_MS)
    return () => window.clearTimeout(id)
  }, [active, auto, desktop, steps.length])

  const select = (index: number) => {
    setAuto(false)
    const track = trackRef.current
    if (!desktop || !track) {
      setActive(index)
      return
    }
    const rect = track.getBoundingClientRect()
    const scrollable = rect.height - (window.innerHeight - HEADER_HEIGHT)
    const top = window.scrollY + rect.top - HEADER_HEIGHT + ((index + 0.5) / steps.length) * scrollable
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <div
      ref={trackRef}
      style={{ '--tour-extra': steps.length - 1 } as CSSProperties}
      className="lg:h-[calc(100vh-4rem+var(--tour-extra)*55vh)]"
    >
      <div className="grid items-center gap-10 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:max-h-[900px] lg:grid-cols-12 lg:gap-8">
        <div className="flex justify-center lg:col-span-5">
          <PhoneFrame className="w-[240px] sm:w-[300px] lg:w-[min(300px,calc((100vh-7rem)*0.45))]">
            {steps.map((step, index) => (
              <img
                key={step.src}
                src={step.src}
                alt={index === active ? step.alt : ''}
                aria-hidden={index !== active}
                width={SCREEN_WIDTH}
                height={SCREEN_HEIGHT}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  index === active ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </PhoneFrame>
        </div>
        <ol className="lg:col-span-7">
          {steps.map((step, index) => {
            const open = index === active
            const panelId = `tour-panel-${index}`
            return (
              <li key={step.label} className="relative border-t border-line last:border-b">
                <span
                  aria-hidden
                  className={`absolute top-0 left-0 h-0.5 bg-brand transition-[width] duration-500 ${
                    open ? 'w-full' : 'w-0'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex w-full items-baseline gap-4 py-5 text-left short:py-3"
                >
                  <span
                    className={`text-base font-semibold tabular-nums ${open ? 'text-brand-deep' : 'text-muted'}`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-semibold text-ink-soft">{step.label}</span>
                    <span
                      className={`mt-1 block font-serif text-heading transition-colors short:text-2xl ${
                        open ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {step.title}
                    </span>
                  </span>
                </button>
                <div
                  id={panelId}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-10 short:pb-4">
                      <p className="max-w-xl text-lg leading-8 text-ink-soft short:leading-7">{step.body}</p>
                      {step.verse ? (
                        <blockquote className="mt-5 max-w-xl border-l-2 border-line pl-5 short:hidden">
                          <p className="font-serif text-xl leading-8 text-ink italic">“{step.verse.text}”</p>
                          <footer className="mt-1 text-base text-muted">{step.verse.ref}</footer>
                        </blockquote>
                      ) : null}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
