import { IoArrowRedoOutline, IoChatbubbleEllipsesOutline } from 'react-icons/io5'
import { mdiHandsPray } from '@mdi/js'

/** Same icons as the app's video overlay (MaterialCommunityIcons hands-pray, Ionicons). */
export function PrayIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d={mdiHandsPray} />
    </svg>
  )
}

export function CommentIcon({ className = '' }: { className?: string }) {
  return <IoChatbubbleEllipsesOutline className={className} aria-hidden />
}

export function ShareIcon({ className = '' }: { className?: string }) {
  return <IoArrowRedoOutline className={className} aria-hidden />
}

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Verified">
      <path
        fill="#0AAEEF"
        d="M12 1.5l2.6 1.9 3.2-.2 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.2z"
      />
      <path fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M12 6.5v11M8.5 10.5h7" />
    </svg>
  )
}
