"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { EASE_OUT_EXPO } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
};

export default function HeroSection() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  // Mobile + Save-Data + reduced-motion visitors get the static poster only:
  // no video download at all. Desktop gets the (compressed) looping clip.
  const [videoEnabled, setVideoEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setVideoEnabled(mq.matches && !conn?.saveData && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-paper">
      {/* Fallback treatment (visible until/if the hero clip loads) */}
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0">
        <span className="text-stroke font-display absolute -right-8 top-1/2 -translate-y-1/2 select-none text-[42vw] leading-none opacity-40 lg:text-[30rem]">
          IQ
        </span>
      </div>

      {/* Hero media: looping clip on larger screens, static poster on
          mobile / Save-Data / reduced-motion (no video bytes downloaded). */}
      {videoEnabled ? (
        <video
          ref={videoRef}
          style={{ objectPosition: "42% 50%" }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-70" : "opacity-0"
          }`}
          poster={site.heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => setVideoReady(true)}
        >
          <source src={site.heroVideoWebm} type="video/webm" />
          <source src={site.heroVideo} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={site.heroPoster}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          style={{ objectPosition: "42% 50%" }}
          className="object-cover opacity-70"
        />
      )}

      {/* Readability overlays */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <motion.div
        variants={reduce ? undefined : container}
        initial="hidden"
        animate="show"
        className="wrap relative z-10 flex flex-1 flex-col justify-end pb-16 pt-36"
      >
        <motion.p variants={reduce ? undefined : item} className="eyebrow text-paper/60">
          Personal Portfolio — Developer / Builder
        </motion.p>

        <motion.h1
          variants={reduce ? undefined : item}
          className="font-display mt-6 leading-[0.88] tracking-tight uppercase"
        >
          <span className="block text-[clamp(3.4rem,12vw,10.5rem)]">Imam</span>
          <span className="text-stroke block text-[clamp(3.4rem,12vw,10.5rem)]">Qolandani</span>
        </motion.h1>

        <motion.p
          variants={reduce ? undefined : item}
          className="mt-8 max-w-xl text-xl font-medium leading-snug text-paper/90 md:text-2xl"
        >
          {site.headline}
        </motion.p>

        <motion.p
          variants={reduce ? undefined : item}
          className="mt-4 max-w-lg leading-relaxed text-paper/60"
        >
          {site.intro}
        </motion.p>

        <motion.div variants={reduce ? undefined : item} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-95"
          >
            View Projects
            <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 font-semibold text-paper backdrop-blur-sm transition-all duration-300 hover:border-paper hover:bg-paper/10 active:scale-95"
          >
            Contact Me
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        <motion.div
          variants={reduce ? undefined : item}
          className="mt-16 flex items-center justify-between border-t border-paper/20 pt-5 text-xs font-semibold tracking-[0.2em] text-paper/50 uppercase"
        >
          <span className="hidden sm:block">Developer — Builder — Technology Enthusiast</span>
          <span className="sm:hidden">Scroll</span>
          <span className="flex items-center gap-2">
            Scroll
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
