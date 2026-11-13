import { useEffect, useState } from 'react'
import { useI18n } from '#/i18n'
import { localizedPath } from '#/i18n/config'
import { APP_STORE_URL, PLAY_STORE_URL } from '#/lib/site'

const SHOW_AFTER_PX = 480

function storeUrlForDevice(): string | null {
  const ua = navigator.userAgent
  const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
  if (/iPhone|iPad|iPod/.test(ua) || iPadOS) return APP_STORE_URL
  if (/Android/.test(ua)) return PLAY_STORE_URL
  return null
}

/**
 * Phones only: a bar pinned to the bottom with one button to the right store.
 * It shows after the hero and hides again when the page's own download section is on screen.
 */
export function GetAppBar() {
  const { t, locale } = useI18n()
  const fallback = `${localizedPath(locale, '/')}#download`
  const [store, setStore] = useState<string | null>(null)
  const href = store ?? fallback
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setStore(storeUrlForDevice())

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const download = document.getElementById('download')
        const downloadOnScreen = download ? download.getBoundingClientRect().top < window.innerHeight : false
        setVisible(window.scrollY > SHOW_AFTER_PX && !downloadOnScreen)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex items-center gap-3">
        <img src="/splash-logo.png" alt="" width={36} height={37} className="h-9 w-auto" />
        <div className="min-w-0 flex-1">
          <p className="text-base leading-5 font-semibold text-ink">theWell</p>
          <p className="truncate text-sm text-muted">{t.common.freeToDownload}</p>
        </div>
        <a
          href={href}
          className="inline-flex h-12 shrink-0 items-center rounded-xl bg-brand px-5 text-base font-semibold text-white transition-colors active:bg-brand-deep"
        >
          {t.common.getTheApp}
        </a>
      </div>
    </div>
  )
}
