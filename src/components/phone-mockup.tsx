import type { ReactNode } from 'react'

/** Screenshots are 1320×2868 (iPhone Pro Max), exported at 660px wide. */
export const SCREEN_WIDTH = 660
export const SCREEN_HEIGHT = 1434

export function PhoneFrame({
  children,
  className = 'w-[264px] sm:w-[292px]',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`relative shrink-0 rounded-[46px] bg-[#111] p-[9px] shadow-[0_30px_60px_-20px_rgba(26,31,36,0.45)] ring-1 ring-black/40 ${className}`}
    >
      <div className="relative aspect-[1320/2868] w-full overflow-hidden rounded-[38px] bg-black">
        {children}
        <div className="absolute top-[1.4%] left-1/2 h-[3.8%] w-[24%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}
