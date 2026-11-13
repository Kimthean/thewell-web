import { createFileRoute } from '@tanstack/react-router'
import { ImmersiveFeed } from '#/components/feed/immersive-feed'
import { getMessages } from '#/i18n'
import { resolveLocale } from '#/i18n/config'
import { FEED } from '#/lib/feed'
import { pageHead } from '#/lib/site'

export const Route = createFileRoute('/{-$locale}/preview')({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale)
    const base = pageHead({ title: getMessages(locale).meta.previewTitle, path: '/', locale })
    return { ...base, meta: [...base.meta, { name: 'robots', content: 'noindex' }] }
  },
  component: PreviewPage,
})

function PreviewPage() {
  return <ImmersiveFeed posts={FEED} />
}
