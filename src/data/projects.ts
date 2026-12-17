export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  stack: string[];
  /** Monogram shown on the generated monochrome cover art. */
  monogram: string;
  github?: string;
  live?: string;
  featured: boolean;
}

/**
 * Descriptions are based on each project's own README / repository metadata.
 * No invented metrics, user counts, or production claims.
 */
export const projects: Project[] = [
  {
    slug: "quand-script",
    name: "Quand Script",
    tagline: "A statically typed language with a Rust-powered toolchain",
    description:
      "Quand is a statically typed programming language with Python-inspired syntax and a Rust-powered toolchain — compiler, interpreter, formatter, build system, SDK manager, and a transactional installer with signed release-metadata verification, in one developer-focused package. The project documents capability status honestly wherever it matters.",
    category: "Language Tooling",
    stack: ["Rust", "Compiler", "Interpreter", "CLI"],
    monogram: "Qd",
    github: "https://github.com/dani12po/Quand-Script",
    featured: true,
  },
  {
    slug: "koramp",
    name: "Koramp",
    tagline: "Crypto on/off-ramp for the Indonesian market (beta)",
    description:
      "A beta crypto on/off-ramp platform for Indonesia: buy SOL, ETH, or BNB with Rupiah via QRIS, or sell crypto to IDR through bank payout and e-wallet top-ups. Wallet-first with no account signup, built on Next.js, Prisma, and PostgreSQL (Neon), with EVM and Solana wallet support.",
    category: "Web3 Product",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Wagmi", "Solana"],
    monogram: "Kr",
    github: "https://github.com/dani12po/Koramp",
    live: "https://koramp.xyz",
    featured: true,
  },
  {
    slug: "gemhunter",
    name: "GemHunter",
    tagline: "All-in-one Solana token trading platform",
    description:
      "Solana Gem Hunter combines a real-time token scanner with automatic scoring, in-browser swaps via the Jupiter Aggregator, liquidity pool management through Raydium CPMM, and SPL token creation with metadata — all in one Next.js web app connected to Phantom and Solflare wallets.",
    category: "Web3 Product",
    stack: ["Next.js", "TypeScript", "Solana Web3.js", "Jupiter API", "Raydium SDK"],
    monogram: "Gh",
    github: "https://github.com/dani12po/gemhunter",
    live: "https://gemhunter-nu.vercel.app",
    featured: true,
  },
  {
    slug: "giwa-bridge",
    name: "GIWA Bridge",
    tagline: "Sepolia ↔ GIWA ETH bridge automation",
    description:
      "A Python toolkit for bridging ETH between Sepolia Testnet (L1) and the GIWA Network (L2): deposits, withdrawals, automatic raw-transaction storage, real-time L2→L1 withdrawal status monitoring, dual-network balance display, and direct explorer links for every transaction.",
    category: "Web3 Tooling",
    stack: ["Python", "Web3.py", "Ethereum", "L2"],
    monogram: "Gw",
    github: "https://github.com/dani12po/GIWA-BRIDGE",
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
