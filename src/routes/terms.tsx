import { createFileRoute, redirect } from '@tanstack/react-router'
import { TERMS_URL } from '#/lib/site'

export const Route = createFileRoute('/terms')({
  beforeLoad: () => {
    throw redirect({ href: TERMS_URL })
  },
})
