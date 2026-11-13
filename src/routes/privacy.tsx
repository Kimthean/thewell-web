import { createFileRoute, redirect } from '@tanstack/react-router'
import { PRIVACY_URL } from '#/lib/site'

export const Route = createFileRoute('/privacy')({
  beforeLoad: () => {
    throw redirect({ href: PRIVACY_URL })
  },
})
