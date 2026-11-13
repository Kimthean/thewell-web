import { createFileRoute } from '@tanstack/react-router'
import { LOCALES, localizedPath } from '#/i18n/config'
import { SITE_URL } from '#/lib/site'

const PATHS = ['/', '/about']

function entry(path: string, href: string) {
  const alternates = LOCALES.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}${localizedPath(l.code, path)}"/>`,
  ).join('\n')
  return `  <url>\n    <loc>${href}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${path}"/>\n  </url>`
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const urls = PATHS.flatMap((path) =>
          LOCALES.map((l) => entry(path, `${SITE_URL}${localizedPath(l.code, path)}`)),
        ).join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
