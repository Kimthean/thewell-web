import { useI18n } from '#/i18n'
import { APP_STORE_URL, PLAY_STORE_URL } from '#/lib/site'

/** Official Apple and Google badges, shown at the same height as their guidelines require. */
const STORES: Array<{ href: string; src: string; alt: 'appStoreAlt' | 'playStoreAlt'; width: number }> = [
  {
    href: APP_STORE_URL,
    src: '/badges/app-store.svg',
    alt: 'appStoreAlt',
    width: 156,
  },
  {
    href: PLAY_STORE_URL,
    src: '/badges/google-play.png',
    alt: 'playStoreAlt',
    width: 175,
  },
]

export function StoreButtons({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {STORES.map((store) => (
        <a
          key={store.href}
          href={store.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit rounded-[10px] transition-opacity hover:opacity-85"
        >
          <img src={store.src} alt={t.common[store.alt]} width={store.width} height={52} className="block h-[52px] w-auto" />
        </a>
      ))}
    </div>
  )
}
