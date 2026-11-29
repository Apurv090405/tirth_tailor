"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import DressArt from "./DressArt";
import type { ArtKind, Bi } from "@/content/site";

export default function PageHero({ title, sub, art = "blouse", palette = 0 }: { title: Bi; sub: Bi; art?: ArtKind; palette?: number }) {
  return (
    <section className="relative overflow-hidden bg-maroon pb-20 pt-32 text-ivory md:pb-28 md:pt-40">
      <div className="bandhani absolute inset-0 opacity-35" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute -right-10 bottom-0 h-64 w-52 opacity-30 md:right-10 md:h-96 md:w-80 md:opacity-60"
        initial={{ y: 80, rotate: 10, opacity: 0 }}
        animate={{ y: 0, rotate: -4, opacity: 0.6 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <DressArt kind={art} palette={palette === 0 ? 3 : palette} className="h-full w-full" />
      </motion.div>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mb-5 text-sm text-gold-soft/80" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gold"><span lang="gu">હોમ</span> / Home</Link> <span className="mx-2">✂ - - -</span>{" "}
          <span className="text-ivory">{title.en}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span lang="gu" className="block font-gu text-5xl font-bold leading-tight md:text-7xl">{title.gu}</span>
          <span className="mt-1 block font-display text-3xl italic text-gold-soft md:text-5xl">{title.en}</span>
        </motion.h1>
        <svg viewBox="0 0 300 16" className="mt-4 h-4 w-64" aria-hidden>
          <motion.path
            d="M2 8 Q 40 0 75 8 T 150 8 T 225 8 T 298 8"
            fill="none"
            stroke="#E3A82B"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 1.4 }}
          />
        </svg>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-5 max-w-xl">
          <p lang="gu" className="font-gu text-lg text-ivory/90 md:text-xl">{sub.gu}</p>
          <p className="text-ivory/60">{sub.en}</p>
        </motion.div>
      </div>
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-6 w-full md:h-10" aria-hidden>
        <path d="M0 40 V20 Q 30 0 60 20 T 120 20 T 180 20 T 240 20 T 300 20 T 360 20 T 420 20 T 480 20 T 540 20 T 600 20 T 660 20 T 720 20 T 780 20 T 840 20 T 900 20 T 960 20 T 1020 20 T 1080 20 T 1140 20 T 1200 20 T 1260 20 T 1320 20 T 1380 20 T 1440 20 V40 Z" fill="#FBF5EC" />
      </svg>
    </section>
  );
}
