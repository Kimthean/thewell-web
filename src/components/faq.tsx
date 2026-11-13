import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

export function Faq({ items }: { items: Array<{ q: string; a: ReactNode }> }) {
  return (
    <div className="border-b border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-t border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-xl font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              aria-hidden
              className="size-6 shrink-0 text-brand-deep transition-transform group-open:rotate-45"
            />
          </summary>
          <div className="max-w-2xl pb-7 text-lg leading-8 text-ink-soft">{item.a}</div>
        </details>
      ))}
    </div>
  )
}
