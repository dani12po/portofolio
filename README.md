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

## Featured projects

Detail pages live at `/projects/<slug>` (problem, architecture flow, capability
status — Implemented / Partial / Beta / Testnet tooling, mirroring each repo's own README).
Project cards on the site link to these pages.

| Project | What it is | Source | Live |
| --- | --- | --- | --- |
**Featured**

| Project | What it is | Source | Live |
| --- | --- | --- | --- |
| Quand Script | Statically typed language, Rust toolchain (compiler, interpreter, formatter, build system, SDK manager) | [github.com/dani12po/Quand-Script](https://github.com/dani12po/Quand-Script) | CLI project — no web demo |
| ZEVORA | Self-hosted AI coding workspace (FastAPI, local Llama 3 8B + cloud providers, hybrid router, approval-gated MCP tools) | [github.com/dani12po/zevora](https://github.com/dani12po/zevora) | Self-hosted — no public demo |
| KORAMP | Beta IDR crypto on/off-ramp (QRIS buy; bank/e-wallet payout sell), wallet-first; docs at [docs-growai.vercel.app](https://docs-growai.vercel.app/) | [github.com/dani12po/Koramp](https://github.com/dani12po/Koramp) | [www.koramp.xyz](https://www.koramp.xyz) |
| GemHunter | Solana token scanner/scoring, Jupiter swaps, Raydium CPMM liquidity, SPL token creator | [github.com/dani12po/gemhunter](https://github.com/dani12po/gemhunter) | Hosted demo currently unavailable (404); run locally per its README |

**Additional**

| Project | What it is | Source | Live |
| --- | --- | --- | --- |
| Singkt | Next.js publishing toolkit — URL shortener, yt-dlp/ffmpeg media downloader, bilingual blog with 14-locale SEO; VPS/Docker deployment | [github.com/dani12po/singkt](https://github.com/dani12po/singkt) | VPS-only by design; Vercel demo unavailable (404) |
| Shelby Drop | Next.js explorer for public Shelby Network (Aptos) files — wallet browsing, blob decoding, in-browser preview, sharing | [github.com/dani12po/shelby-drop](https://github.com/dani12po/shelby-drop) | Hosted demo currently unavailable (404) |
| NexLink | Arc Testnet DApp — Circle CCTP v2 bridge with manual attestation, StableFX swap, x402 nanopayments, faucet | [github.com/dani12po/NexLink](https://github.com/dani12po/NexLink) | [nexlink-xi.vercel.app](https://nexlink-xi.vercel.app/) (testnet) |

**Experiments & Tools** (GIWA Bridge keeps its case-study page; the other two are cards linking to GitHub)

| Project | What it is | Source | Live |
| --- | --- | --- | --- |
| GIWA Bridge | Python Sepolia ↔ GIWA L2 testnet bridge automation | [github.com/dani12po/GIWA-BRIDGE](https://github.com/dani12po/GIWA-BRIDGE) | Local testnet script — no demo |
| WebToNative | Node.js CLI: Google Apps Script web apps → Next.js migration → Android APK, E2EE vault dashboard | [github.com/dani12po/WebToNative](https://github.com/dani12po/WebToNative) | Local CLI — no demo |
| Canton Validator Setup | Ordered shell scripts for a Canton validator (Docker, nginx, Keycloak OIDC, optional PQS) | [github.com/dani12po/canton-validator-setup](https://github.com/dani12po/canton-validator-setup) | Own server only — no demo |

Authentic screenshots of live sites (captured from the running apps):

![KORAMP live site screenshot](public/images/koramp-shot.jpg)

![NexLink live site screenshot](public/images/nexlink-shot.jpg)

Other projects use monochrome cover artwork generated in-repo
(`public/images/<slug>.svg`) — no screenshots are fabricated for CLI/self-hosted/testnet tools.

Project information is maintained manually in `src/data/projects.ts` — there is no
CI/CD, scheduled sync, or automatic GitHub polling anywhere in this repository.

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

> **TODO before public launch:** `site.url` in `src/data/site.ts` currently holds
> a placeholder (`https://imamqolandani.vercel.app`, verified 404 on 2026-12-18).
> Set it to the real production domain — it feeds `metadataBase` (layout),
> sitemap, and robots. Also set `site.email` in the same file once a public
> address is confirmed; the contact section renders it automatically.
