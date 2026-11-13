# thewell-web

Marketing site for https://www.thewell.space. TanStack Start + Tailwind v4, served by Nitro (Node).

Share links and universal links stay on `thewell-links` (`links.thewell.space`).

```sh
pnpm install
pnpm dev        # http://localhost:3010
pnpm build && pnpm start
```

## Placeholders to replace

- **App screenshots** live in `public/screens/`. They were captured from the iOS simulator (iPhone Pro Max, 1320×2868) and exported at 660px wide. To swap one, replace the file with the same name.
- **Hero video** is `public/screens/hero-for-you.mp4`: a 14-second muted reel of the real For You feed, scrolling through five top videos. Poster: `hero-for-you-poster.jpg`.
- **Community content** (numbers, the video strip, Dove questions) is a hand-updated snapshot in `src/lib/community.ts`. Strip covers are in `public/feed/{postId}.jpg`. The site never queries the database.
- **Social links:** `SOCIAL_LINKS` in `src/lib/site.ts`.
- **Share image:** `pageHead` in `src/lib/site.ts` uses `/icon.png`. Add a 1200×630 `og-image.png` and switch to `summary_large_image`.

`/privacy` and `/terms` redirect to the PDFs on the CDN.
