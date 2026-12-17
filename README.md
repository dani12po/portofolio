# IMAM QOLANDANI — Personal Portfolio

Premium monochrome personal portfolio built with Next.js (App Router), TypeScript,
Tailwind CSS v4, Framer Motion, and Lucide React.

Design language adapted from the `porto.zip` reference (Anton + Inter, `#ECECEC` /
`#0B0B0B` palette, editorial oversized typography) — rebuilt as a clean Next.js
application. All legacy XNK business content has been removed.

## Hero video

The hero clip (`aku2.mp4` — man looking at laptop screen, 1280×720) is copied to
`public/videos/hero.mp4`, with a frame extracted as the poster
(`public/images/hero-poster.jpg`). The hero uses HTML5 video with
`autoplay muted loop playsInline`, `object-fit: cover`, and a poster/fallback treatment,
and respects `prefers-reduced-motion`.

The personal logo (`logo.png`, IQ monogram) is processed to
`public/images/logo-mark.jpg` (header/footer) and `src/app/apple-icon.png`.

## Contact info

Edit `src/data/site.ts` — verified links only (GitHub, X). Set `email` once a public
address is confirmed; the contact section renders it automatically.

## Develop

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run typecheck
npm run build
```

## Browser QA (Playwright)

```bash
npm run test:visual   # 12 combinations: 4 pages × desktop/tablet/mobile
npm run test:e2e      # navigation, routes, branding guards, external links
```

Screenshots land in `artifacts/visual-qa/`. `playwright.config.ts` keeps all
browser/temp paths inside the project (`.pw-browsers/`, `.tmp-qa/`) so the suite
also works when the system drive has no free space, and manages the production
server lifecycle on port 3100 via `webServer` (reuses a healthy server if present).

Install browsers once with `npx playwright install chromium`.

## Deploy (Vercel)

Import the repository in Vercel — no custom configuration required.
Update `metadataBase` / sitemap / robots URLs in `src/app/layout.tsx`,
`src/app/sitemap.ts`, and `src/app/robots.ts` if a custom domain is attached.
