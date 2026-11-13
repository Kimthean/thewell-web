import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { StoreButtons } from '#/components/store-buttons'
import { format, useI18n } from '#/i18n'
import { COUNTRIES } from '#/lib/community'

export type JoinReason = 'pray' | 'comment' | 'app'

export type JoinSheetHandle = { open: (reason: JoinReason) => void }

export const JoinSheet = forwardRef<JoinSheetHandle>(function JoinSheet(_, ref) {
  const { t, number } = useI18n()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [reason, setReason] = useState<JoinReason>('app')

  useImperativeHandle(ref, () => ({
    open(next) {
      setReason(next)
      dialogRef.current?.showModal()
    },
  }))

  const close = () => dialogRef.current?.close()
  const join = t.preview.join[reason]
  const copy = { title: join.title, body: format(join.body, { count: number(COUNTRIES) }) }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="join-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) close()
      }}
      className="m-0 mt-auto w-full max-w-none rounded-t-3xl bg-card p-0 text-ink backdrop:bg-black/50 sm:m-auto sm:max-w-lg sm:rounded-3xl"
    >
      <div className="p-6 pb-8 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="join-title" className="font-serif text-heading">
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={t.common.close}
            className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-ink/5"
          >
            <X className="size-6" />
          </button>
        </div>
        <p className="mt-3 text-lg leading-8 text-ink-soft">{copy.body}</p>
        <div className="mt-6 flex items-center gap-6">
          <StoreButtons className="flex-1 flex-col sm:flex-col" />
          <div className="hidden shrink-0 flex-col items-center gap-2 sm:flex">
            <img src="/get-the-app-qr.svg" alt="" width={112} height={112} className="size-28" />
            <span className="text-sm text-muted">{t.preview.scanWithPhone}</span>
          </div>
        </div>
      </div>
    </dialog>
  )
})
