export type CapabilityStatus = "Implemented" | "Partial" | "Beta" | "Testnet tooling";

/** Portfolio hierarchy: featured case studies, additional projects, experiments. */
export type ProjectTier = "featured" | "additional" | "experiment";

export interface Capability {
  label: string;
  status: CapabilityStatus;
  note?: string;
}

export interface ArchitectureStep {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  stack: string[];
  monogram: string;
  github?: string;
  live?: string;
  featured: boolean;
  tier: ProjectTier;
  /** Whether a full case-study page exists for this project (default true). */
  detail?: boolean;
  /** Documentation site URL, when the project has one (e.g. KORAMP Docs). */
  docs?: string;
  /** Repository creation year (from GitHub) — factual milestone. */
  startedYear: number;
  /** The problem the project addresses, in the project's own terms. */
  problem: string;
  /** Ordered architecture flow, derived from each project's README/source. */
  architecture: ArchitectureStep[];
  capabilities: Capability[];
  /** Authentic screenshot of the live demo, when one exists. */
  screenshot?: string;
  /** Optional honest note about demo availability/status. */
  liveNote?: string;
  /** Concise (~140–160 chars) search/social description. Falls back to tagline. */
  seoDescription?: string;
  /** Schema.org type used for this project's JSON-LD on its detail page. */
  schemaType: "SoftwareApplication" | "SoftwareSourceCode";
  role: string;
}

/**
 * Descriptions are based on each project's own README / repository metadata.
 * No invented metrics, user counts, or production claims. Capability statuses
 * mirror what each README documents about itself.
 */
export const projects: Project[] = [
  {
    slug: "quand-script",
    name: "Quand Script",
    tagline: "A statically typed language with a Rust-powered toolchain",
    seoDescription:
      "Quand Script is a statically typed programming language with a Rust toolchain: compiler, interpreter, formatter, build system and SDK manager.",
    schemaType: "SoftwareSourceCode",
    description:
      "Quand is a statically typed programming language with Python-inspired syntax and a Rust-powered toolchain — compiler, interpreter, formatter, build system, SDK manager, and a transactional installer with signed release-metadata verification, in one developer-focused package. The project documents capability status honestly wherever it matters.",
    category: "Language Tooling",
    stack: ["Rust", "Compiler", "Interpreter", "CLI"],
    monogram: "Qd",
    github: "https://github.com/dani12po/Quand-Script",
    featured: true,
    tier: "featured",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Expressive, readable languages usually trade away strict typing and tooling safety. Quand explores the opposite direction: Python-style indentation readability with a statically typed core, secure defaults (default-deny filesystem capabilities, bounds-checked operations, resource limits), and a complete developer toolchain instead of scattered scripts.",
    architecture: [
      { title: ".qd Source", detail: "Statically typed, Python-inspired syntax. Canonical extension .qd." },
      { title: "Lexer + Parser", detail: "Rust frontend producing an AST, with a formatter and coded diagnostics." },
      { title: "Type Checker", detail: "Static typing with no implicit conversions; errors carry stable codes." },
      { title: "Tree-Walking Interpreter", detail: "Default execution backend for Quand programs." },
      { title: "IR + IR Interpreter", detail: "Verified intermediate representation with its own checker." },
      { title: "Cranelift Native Backend", detail: "JIT/AOT compilation — currently for the Int/Bool subset only." },
      { title: "quand CLI Toolchain", detail: "Build system with SHA-256 content cache, local packages, SDK manager, transactional installer with signed release metadata." },
    ],
    capabilities: [
      { label: "Lexer, parser, AST, formatter", status: "Implemented" },
      { label: "Static type system with coded diagnostics", status: "Implemented" },
      { label: "Tree-walking interpreter (default backend)", status: "Implemented" },
      { label: "IR + IR interpreter with verifier", status: "Implemented" },
      { label: "Build system with content cache (.qbuild bundles)", status: "Implemented" },
      { label: "Local packages, SDK manager, signed transactional installer", status: "Implemented" },
      { label: "Cranelift native JIT/AOT compilation", status: "Partial", note: "Int/Bool value subset (plus value-less functions); everything else runs on the interpreter or IR interpreter." },
    ],
    liveNote:
      "No live web demo — Quand is a CLI/language project. Installation and examples are documented in the repository.",
  },
  {
    slug: "zevora",
    name: "ZEVORA",
    tagline: "Self-hosted AI coding workspace with local-first inference",
    seoDescription:
      "ZEVORA is a self-hosted AI coding workspace: local Llama 3 inference, cloud providers, hybrid routing, project context and approval-gated MCP tools.",
    schemaType: "SoftwareApplication",
    description:
      "A self-hosted AI coding workspace that runs on your own machine: bundled local Llama 3 8B via llama.cpp for fully offline work, cloud providers (DeepSeek, OpenAI, Anthropic, Gemini, xAI, NVIDIA NIM) when wanted, an adaptive hybrid router, project-context indexing, and approval-gated MCP tools — packaged with Docker so code and data stay local.",
    category: "AI Developer Tool",
    stack: ["Python", "FastAPI", "llama.cpp", "Docker", "MCP"],
    monogram: "Zv",
    github: "https://github.com/dani12po/zevora",
    featured: true,
    tier: "featured",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Cloud AI coding assistants require sending your codebase to third-party APIs. ZEVORA inverts that: inference runs locally by default, cloud models are opt-in per task, and tool actions (files, terminal, git) are approval-gated instead of silently executed.",
    architecture: [
      { title: "FastAPI Gateway", detail: "api/ routers for chats, providers, workspace, tasks, schedules, and Telegram." },
      { title: "Hybrid Router", detail: "Task classification picks the local model for simple work and a cloud provider for complex tasks (agent/intelligence engine)." },
      { title: "Local Model Runtime", detail: "Bundled Llama 3 8B GGUF via llama.cpp — works fully offline, no API key required." },
      { title: "Cloud Providers", detail: "Adapters for DeepSeek, OpenAI, Anthropic, Gemini, xAI, and NVIDIA NIM under agent/providers." },
      { title: "Project Context Engine", detail: "Indexes the codebase (agent/core/project_index.py) so responses are grounded in your files." },
      { title: "Memory & Execution", detail: "Persistent memory store, task planning, scheduling, and approval-gated execution core." },
      { title: "MCP Tools", detail: "File read/write, terminal, and git tools — every action approval-gated." },
    ],
    capabilities: [
      { label: "Local-first inference (bundled Llama 3 8B via llama.cpp, offline)", status: "Implemented" },
      { label: "Cloud provider adapters (DeepSeek / OpenAI / Anthropic / Gemini / xAI / NVIDIA NIM)", status: "Implemented" },
      { label: "Adaptive hybrid routing with task classification", status: "Implemented" },
      { label: "Project-context indexing and persistent memory", status: "Implemented" },
      { label: "Approval-gated MCP file / terminal / git tools", status: "Implemented" },
      { label: "Docker self-hosted deployment with CI test suite (36 test files)", status: "Implemented", note: "Self-hosted by design: first run downloads the local model, so it needs disk space and a capable machine. Version 0.2.0 — not presented as a hosted production service." },
    ],
    liveNote:
      "No public demo — ZEVORA is self-hosted software. Install and run it locally (Docker) per the repository README; expect a local model download on first run.",
  },
  {
    slug: "koramp",
    name: "Koramp",
    tagline: "Crypto on/off-ramp for the Indonesian market (beta)",
    seoDescription:
      "KORAMP is a beta crypto on/off-ramp for Indonesia: buy SOL, ETH or BNB with QRIS, or sell to IDR by bank or e-wallet — wallet-first, no signup.",
    schemaType: "SoftwareApplication",
    description:
      "A beta crypto on/off-ramp platform for Indonesia: buy SOL, ETH, or BNB with Rupiah via QRIS, or sell crypto to IDR through bank payout and e-wallet top-ups. Wallet-first with no account signup, built on Next.js, Prisma, and PostgreSQL (Neon), with EVM and Solana wallet support.",
    category: "Web3 Product",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Wagmi", "Solana"],
    monogram: "Kr",
    github: "https://github.com/dani12po/Koramp",
    live: "https://www.koramp.xyz",
    docs: "https://docs-growai.vercel.app/",
    featured: true,
    tier: "featured",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Indonesian users who want crypto with Rupiah usually face account onboarding and exchange flows built for traders, not for a simple buy or sell. Koramp is wallet-first: connect a wallet, pay by QRIS or receive IDR/e-wallet payout, no signup. The README is explicit that this is a beta in active development and not a licensed financial service.",
    architecture: [
      { title: "Next.js Web App", detail: "Wallet-first UI — no account registration required to transact." },
      { title: "Wallet Layer", detail: "Wagmi + RainbowKit for EVM chains; Solana Wallet Adapter for Solana." },
      { title: "On-Ramp (Buy)", detail: "User pays by QRIS via KiPay → payment confirmed → crypto sent from hot wallet." },
      { title: "Off-Ramp · Bank (Sell)", detail: "User sends crypto to a deposit address → Xendit Payout v3 transfers IDR to a bank account." },
      { title: "Off-Ramp · E-Wallet (Sell)", detail: "FYAS PPOB tops up GoPay/OVO/ShopeePay/DANA at fixed denominations (nearest below payout). " },
      { title: "Data Layer", detail: "Prisma ORM over PostgreSQL (Neon) for transactions and orders." },
    ],
    capabilities: [
      { label: "Buy SOL/ETH/BNB with IDR via QRIS (KiPay, no KYC)", status: "Beta" },
      { label: "Sell crypto → IDR bank payout (Xendit Payout v3)", status: "Beta" },
      { label: "Sell crypto → e-wallet top-up (FYAS PPOB, fixed denominations)", status: "Beta" },
      { label: "Wallet-first flow on EVM + Solana without signup", status: "Beta", note: "Live site currently runs on testnet networks (Solana Devnet, Base Sepolia, BSC Testnet) per its banner." },
    ],
    screenshot: "/images/koramp-shot.jpg",
  },
  {
    slug: "gemhunter",
    name: "GemHunter",
    tagline: "All-in-one Solana token trading platform",
    seoDescription:
      "GemHunter is an all-in-one Solana trading app: real-time token scanner with scoring, Jupiter swaps, Raydium liquidity pools and SPL token creation.",
    schemaType: "SoftwareApplication",
    description:
      "Solana Gem Hunter combines a real-time token scanner with automatic scoring, in-browser swaps via the Jupiter Aggregator, liquidity pool management through Raydium CPMM, and SPL token creation with metadata — all in one Next.js web app connected to Phantom and Solflare wallets.",
    category: "Web3 Product",
    stack: ["Next.js", "TypeScript", "Solana Web3.js", "Jupiter API", "Raydium SDK"],
    monogram: "Gh",
    github: "https://github.com/dani12po/gemhunter",
    featured: true,
    tier: "featured",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Solana token activity is scattered across separate scanners, swap UIs, liquidity dashboards, and token creators — each with its own wallet connection and context switch. GemHunter consolidates discovery, scoring, swapping, liquidity, and token creation into a single wallet-connected workspace.",
    architecture: [
      { title: "Next.js Interface", detail: "App Router frontend; wallet adapter for Phantom and Solflare." },
      { title: "Token Scanner", detail: "Dexscreener multi-source feed (latest profiles + boosted tokens) with 0–100 momentum/liquidity scoring, filters, CSV export, and browser notifications for high scores." },
      { title: "Swap Engine", detail: "Jupiter Aggregator quotes with debounce and auto-refresh; history links out to Solscan." },
      { title: "Liquidity Pools", detail: "Raydium CPMM SDK v2 for add/remove liquidity and creating pools (fee tiers 0.25% / 0.05% / 0.01%), Devnet + Mainnet." },
      { title: "Token Creator", detail: "Mint SPL tokens with name, symbol, supply, decimals, metadata, and logo upload." },
      { title: "Solana Network", detail: "Solana Web3.js settles swaps, LP actions, and token mints on-chain." },
    ],
    capabilities: [
      { label: "Real-time token scanner with scoring, presets, export", status: "Implemented" },
      { label: "In-browser swaps via Jupiter Aggregator", status: "Implemented" },
      { label: "Liquidity pool add/remove/create via Raydium CPMM v2", status: "Implemented" },
      { label: "SPL token creation with metadata + logo", status: "Implemented" },
    ],
    liveNote:
      "A hosted demo was previously deployed (gemhunter-nu.vercel.app) but is currently unavailable (404). The full source is on GitHub and runnable locally per its README.",
  },
  {
    slug: "singkt",
    name: "Singkt",
    tagline: "Short links, downloader & publishing toolkit",
    seoDescription:
      "Singkt is a Next.js toolkit for short links, yt-dlp media downloading and bilingual publishing — Prisma/SQLite, security guards, VPS/Docker deploy.",
    schemaType: "SoftwareApplication",
    description:
      "Singkt (Singkat) is a multi-tool publishing service built on Next.js and Prisma: URL shortening with custom shortcodes, a media downloader pipeline (yt-dlp extraction, ffmpeg muxing), and a bilingual blog — wrapped in security guards, rate limiting, and SEO infrastructure across 14 locales. It is designed to run on a VPS via Docker, not on serverless platforms.",
    category: "Web Application",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Docker", "yt-dlp"],
    monogram: "Sg",
    github: "https://github.com/dani12po/singkt",
    featured: false,
    tier: "additional",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Link shortening, media grabbing, and multilingual publishing usually mean stitching together separate single-purpose sites. Singkt consolidates them into one deployable service — and is explicit about its runtime needs (persistent server, writable SQLite, yt-dlp/ffmpeg binaries) instead of pretending to be serverless-friendly.",
    architecture: [
      { title: "Next.js App", detail: "App Router with [locale] routing and a root layout; admin area behind auth guards." },
      { title: "Link Services", detail: "Shortlink service with custom shortcodes (lib/shortlink-service, shortcode, link-service)." },
      { title: "Downloader Pipeline", detail: "URL detection and resolution, yt-dlp extraction, ffmpeg muxing, event logging, and request guards." },
      { title: "Security Layer", detail: "Security shield, API shield, URL security checks, admin guard/auth, and rate limiting." },
      { title: "Data Layer", detail: "Prisma schema over SQLite (lib/db.ts) for links, posts, and tool state." },
      { title: "SEO & i18n", detail: "Per-locale sitemaps for 14 locales, RSS feeds, dynamic OG images, and bilingual blog content." },
    ],
    capabilities: [
      { label: "URL shortening with custom shortcodes", status: "Implemented" },
      { label: "Media downloader pipeline (extract → resolve → mux)", status: "Implemented", note: "Requires yt-dlp/ffmpeg binaries on the host — persistent server only, not serverless." },
      { label: "Bilingual blog with per-locale sitemaps and RSS", status: "Implemented" },
      { label: "Security guards, admin auth, and rate limiting", status: "Implemented" },
      { label: "Test suite (11 test files: downloader, security, SEO, i18n, routes…)", status: "Implemented" },
      { label: "Docker/VPS deployment", status: "Implemented", note: "README is explicit: deploy on a VPS with Docker; Vercel/serverless will not work for the extractor, temp files, or SQLite." },
    ],
    liveNote:
      "Hosted demo (singkt.vercel.app) is currently unavailable (404) — by design: Singkt needs a persistent VPS with yt-dlp/ffmpeg and writable SQLite. Run it via Docker per the repository README.",
  },
  {
    slug: "shelby-drop",
    name: "Shelby Drop",
    tagline: "Explorer for Shelby Network files",
    seoDescription:
      "Shelby Drop explores public Shelby Network files in the browser: Aptos wallet browsing, blob decoding, JSON/Markdown/media preview and sharing.",
    schemaType: "SoftwareApplication",
    description:
      "Shelby Drop is a Next.js web app for browsing, previewing, and downloading public files stored on the Shelby Network (Aptos): wallet-based access, blob decoding and in-browser preview (JSON, Markdown, media), folder path resolution, and shareable download links.",
    category: "Web3 Product",
    stack: ["Next.js", "TypeScript", "Shelby SDK", "Aptos", "Vercel KV"],
    monogram: "Sd",
    github: "https://github.com/dani12po/shelby-drop",
    featured: false,
    tier: "additional",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Files published to the Shelby Network are wallet-addressed blobs — without a browser, finding, previewing, or sharing one is a raw-SDK exercise. Shelby Drop turns that into a normal file-explorer experience: connect a wallet, browse public blobs, preview content in the browser, download or share a link.",
    architecture: [
      { title: "Next.js Explorer UI", detail: "App Router pages for home, explorer, guide, FAQ, and vision content." },
      { title: "Shelby SDK + Aptos Wallets", detail: "@shelby-protocol/sdk with Aptos wallet adapters; signing/verification helpers in lib/." },
      { title: "Blob Decoding", detail: "Content-aware blob decode / extract / mapper / mime pipeline (lib/blob.*) before display or download." },
      { title: "Preview System", detail: "JSON highlighting, Markdown rendering, and media preview hooks in the browser." },
      { title: "Upload & Sharing", detail: "Upload service with retention options; share-link builder for public downloads." },
      { title: "Stats & Caching", detail: "Network stats hooks backed by Vercel KV." },
    ],
    capabilities: [
      { label: "Browse public Shelby blobs by wallet and path", status: "Implemented" },
      { label: "In-browser preview (JSON, Markdown, media)", status: "Implemented" },
      { label: "Upload with retention options", status: "Implemented" },
      { label: "Shareable download links", status: "Implemented" },
      { label: "Vitest suite (10 test files: uploader, adapter, share service…)", status: "Implemented" },
      { label: "Public hosted demo", status: "Partial", note: "shelby-drop.vercel.app is currently unavailable (404). Repository documentation is minimal — an honest limitation of the current release." },
    ],
    liveNote:
      "Hosted demo (shelby-drop.vercel.app) is currently unavailable (404) and the repository README is minimal. The full source is on GitHub (Next.js + Shelby SDK); run locally per the package scripts.",
  },
  {
    slug: "nexlink",
    name: "NexLink",
    tagline: "Stablecoin bridge & nanopayments on Arc",
    seoDescription:
      "NexLink is an Arc Testnet DApp for Circle USDC: CCTP v2 bridging with manual attestation, StableFX swaps, x402 nanopayments, faucet and history.",
    schemaType: "SoftwareApplication",
    description:
      "NexLink is a testnet DApp on the Arc Network integrating Circle USDC end-to-end: CCTP v2 bridging (Sepolia ↔ Arc) with manual attestation routing, USDC↔EURC swaps via StableFX, x402 micropayments, faucet claims, real-time balances, and ArcScan transaction history.",
    category: "Blockchain Infrastructure",
    stack: ["Next.js", "TypeScript", "Viem", "Wagmi", "Circle CCTP", "x402"],
    monogram: "Nx",
    github: "https://github.com/dani12po/NexLink",
    live: "https://nexlink-xi.vercel.app/",
    featured: false,
    tier: "additional",
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Stablecoin tooling on new networks is usually scattered across bridge UIs, swap widgets, and paywalled APIs. NexLink implements the full loop on Arc testnet — deposit, bridge with manual CCTP attestation handling, swap, and pay per-request via x402 — so the integration itself is inspectable in one codebase.",
    architecture: [
      { title: "Next.js DApp", detail: "App Router interface (app/dapp) with Wagmi/Viem wallet providers." },
      { title: "CCTP v2 Bridge", detail: "USDC Sepolia ↔ Arc via Circle CCTP, with a dedicated attestation API route (app/api/bridge/attestation)." },
      { title: "StableFX Swap", detail: "USDC ↔ EURC swaps on Arc Testnet through StableFX." },
      { title: "x402 Nanopayments", detail: "Micropayment endpoint (app/api/x402/pay) following the x402 HTTP payment protocol." },
      { title: "Faucet & Balances", detail: "Pay-to-claim and free USDC testnet faucet claims; real-time Arc balances." },
      { title: "History", detail: "Transaction history sourced from ArcScan." },
    ],
    capabilities: [
      { label: "CCTP v2 bridge Sepolia ↔ Arc (manual attestation routing)", status: "Beta", note: "Arc Testnet only — not a mainnet bridge." },
      { label: "USDC ↔ EURC swap via StableFX", status: "Beta", note: "Arc Testnet only." },
      { label: "x402 micropayment endpoint", status: "Beta", note: "Testnet payments context." },
      { label: "Faucet claims, real-time balances, ArcScan history", status: "Beta" },
      { label: "Live demo at nexlink-xi.vercel.app", status: "Implemented", note: "Verified reachable during this portfolio update; functionality is testnet-scoped." },
    ],
    screenshot: "/images/nexlink-shot.jpg",
  },
  {
    slug: "giwa-bridge",
    name: "GIWA Bridge",
    tagline: "Sepolia ↔ GIWA ETH bridge automation",
    seoDescription:
      "GIWA Bridge is a Python testnet toolkit for bridging ETH between Sepolia and the GIWA L2: deposits, withdrawals, live status tracking and explorers.",
    schemaType: "SoftwareSourceCode",
    description:
      "A Python toolkit for bridging ETH between Sepolia Testnet (L1) and the GIWA Network (L2): deposits, withdrawals, automatic raw-transaction storage, real-time L2→L1 withdrawal status monitoring, dual-network balance display, and direct explorer links for every transaction.",
    category: "Web3 Tooling",
    stack: ["Python", "Web3.py", "Ethereum", "L2"],
    monogram: "Gw",
    github: "https://github.com/dani12po/GIWA-BRIDGE",
    featured: false,
    tier: "experiment",
    startedYear: 2025,
    role: "Author & maintainer",
    problem:
      "Testing an L2 bridge by hand means juggling two networks, explorers, and withdrawal states manually. GIWA Bridge automates the repetitive parts of Sepolia ↔ GIWA testnet bridging so integration testing is a script run, not a browser-tab exercise — with an explicit warning in its README against mainnet use without audit.",
    architecture: [
      { title: "Python CLI", detail: "Single script entry point; private key loaded from a local .env file." },
      { title: "Sepolia RPC (L1)", detail: "Ethereum Sepolia testnet endpoint for deposits out of L1." },
      { title: "GIWA RPC (L2)", detail: "GIWA Network endpoint with an OnFinality fallback RPC for resilience." },
      { title: "Bridge Actions", detail: "Deposit ETH L1→L2 and withdraw L2→L1 via Web3.py contract calls." },
      { title: "Status Monitor", detail: "Polls L2→L1 withdrawal status in real time and stores raw transactions automatically." },
      { title: "Explorer Links", detail: "Every transaction prints direct explorer links; balances shown for both networks." },
    ],
    capabilities: [
      { label: "Deposit ETH Sepolia → GIWA", status: "Testnet tooling" },
      { label: "Withdraw GIWA → Sepolia with live status tracking", status: "Testnet tooling" },
      { label: "Automatic raw-transaction storage + dual balances", status: "Testnet tooling" },
      { label: "Mainnet use", status: "Partial", note: "README explicitly advises against mainnet without additional audit and security work." },
    ],
    liveNote:
      "No live demo — GIWA Bridge is a local Python script for testnet integration work. Setup is documented in the repository README.",
  },
  {
    slug: "webtonative",
    name: "WebToNative",
    tagline: "CLI: Google Apps Script web apps → Next.js & Android",
    schemaType: "SoftwareSourceCode",
    description:
      "Node.js CLI generator that scaffolds modular Google Apps Script web apps (Sheets-backed), migrates them to Next.js, and builds native Android APKs — with an end-to-end-encrypted device-vault dashboard. Thorough Indonesian documentation; monolithic entrypoint.",
    category: "Developer Tool",
    stack: ["Node.js", "Google Apps Script", "Android", "clasp"],
    monogram: "Wn",
    github: "https://github.com/dani12po/WebToNative",
    featured: false,
    tier: "experiment",
    detail: false,
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Small internal tools often start as Google Apps Script web apps and then hit a ceiling: no native mobile presence, no modern frontend, and secrets handled ad-hoc. WebToNative generates the GAS app, migrates it to Next.js when it outgrows Sheets, and packages an Android build — with an E2EE vault for device-side secrets.",
    architecture: [
      { title: "CLI Generator", detail: "Single Node entrypoint (index.js) scaffolding modular GAS web apps." },
      { title: "GAS Templates", detail: "Templates for Apps Script projects deployed via clasp with Sheets as the initial datastore." },
      { title: "Next.js Migration", detail: "Generates a Next.js target when a GAS app needs a modern frontend." },
      { title: "Android Builder", detail: "scripts/create-native-android.js produces native Android APKs (Temurin JDK 17)." },
      { title: "Dashboard & Vault", detail: "Web dashboard agent plus E2EE device vault crypto (scripts/vault-crypto.js)." },
    ],
    capabilities: [
      { label: "Google Apps Script web-app generation and deploy", status: "Implemented" },
      { label: "Migration path from GAS to Next.js", status: "Implemented" },
      { label: "Native Android APK generation", status: "Implemented" },
      { label: "E2EE device-vault dashboard", status: "Implemented" },
      { label: "CI build workflow for the dashboard agent", status: "Implemented", note: "Listed at Experiments & Tools level: a generator CLI with a monolithic entrypoint, not a hosted product." },
    ],
    liveNote:
      "No hosted demo — WebToNative is a local CLI (Node.js + JDK 17 for APK builds). Full documentation (Indonesian) is in the repository README.",
  },
  {
    slug: "canton-validator-setup",
    name: "Canton Validator Setup",
    tagline: "Guided scripts for a Canton validator node",
    schemaType: "SoftwareSourceCode",
    description:
      "Ordered shell scripts for standing up a Canton validator on a Linux server (including Amazon Linux 2023): Docker node install, public nginx proxy by domain, Keycloak OIDC authentication, and optional PQS — a queryable PostgreSQL view of ledger contracts.",
    category: "Infrastructure",
    stack: ["Shell", "Docker", "nginx", "Keycloak", "PostgreSQL"],
    monogram: "Cv",
    github: "https://github.com/dani12po/canton-validator-setup",
    featured: false,
    tier: "experiment",
    detail: false,
    startedYear: 2026,
    role: "Author & maintainer",
    problem:
      "Running a Canton validator by hand means sequencing Docker, reverse-proxy, and OIDC steps from scattered docs. This repo encodes that sequence as four ordered, guided scripts so a fresh Linux server reaches a public, authenticated validator UI repeatably.",
    architecture: [
      { title: "setup.sh", detail: "Installs Docker, downloads and starts the validator node." },
      { title: "proxy.sh", detail: "Installs nginx and exposes the validator UIs publicly via your domain." },
      { title: "auth.sh", detail: "Deploys Keycloak, configures OIDC, restarts the validator with auth enabled." },
      { title: "pqs.sh (optional)", detail: "Deploys PQS — a queryable PostgreSQL view of all ledger contracts." },
    ],
    capabilities: [
      { label: "Validator node install (Docker) on Linux, incl. Amazon Linux 2023", status: "Implemented", note: "Operations scripts, not an application — run in order from the repo root; git is the only prerequisite." },
      { label: "Public nginx reverse proxy by domain", status: "Implemented" },
      { label: "Keycloak OIDC authentication", status: "Implemented" },
      { label: "Optional PQS PostgreSQL contract view", status: "Implemented" },
    ],
    liveNote:
      "No demo — infrastructure scripts for your own Linux server. See the repository README and docs/DAR.md for the step-by-step order.",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const additionalProjects = projects.filter((p) => p.tier === "additional");
export const experimentProjects = projects.filter((p) => p.tier === "experiment");
/** Projects that have a full case-study page (Experiments cards may opt out). */
export const detailProjects = projects.filter((p) => p.detail !== false);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
