"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import DressArt, { palettes } from "./DressArt";
import { BiText, Icon } from "./ui";
import { gallery, galleryCategories, waLink, type GalleryItem } from "@/content/site";

function Art({ g, className }: { g: GalleryItem; className?: string }) {
  if (g.image) return <img src={g.image} alt={g.title.en} className={`h-full w-full object-cover ${className ?? ""}`} loading="lazy" />;
  return <DressArt kind={g.art} palette={g.palette} className={className} title={g.title.en} />;
}

export default function GalleryGrid() {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.filter((g) => cat === "all" || g.category === cat);

  const go = (d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  });

  const current = open !== null ? items[open] : null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <div className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0" role="tablist">
        {galleryCategories.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={cat === c.key}
            onClick={() => setCat(c.key)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition ${cat === c.key ? "text-ivory" : "bg-ivory text-maroon stitch-maroon"}`}
          >
            {cat === c.key && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className="relative">
              <span lang="gu" className="font-gu font-semibold">{c.label.gu}</span> <span className="opacity-70">· {c.label.en}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => {
            const p = palettes[g.palette];
            const tall = i % 3 === 0;
            return (
              <motion.button
                layout
                key={`${g.title.en}-${g.palette}`}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, delay: (i % 8) * 0.04 }}
                onClick={() => setOpen(i)}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-3xl text-left md:mb-5"
                style={{ background: p.bg }}
              >
                <div className="bandhani-soft absolute inset-0" />
                <div className={`relative ${tall ? "aspect-[3/4.2]" : "aspect-[3/3.4]"}`}>
                  <Art g={g} className="h-full w-full px-4 pb-16 pt-3 transition duration-700 group-hover:scale-105 group-hover:-rotate-2" />
                </div>
                <div className="absolute inset-x-2 bottom-2 rounded-2xl bg-ivory px-3 py-2 shadow-md md:inset-x-3 md:bottom-3">
                  <BiText t={g.title} className="font-gu text-sm font-semibold text-maroon md:text-base" enClass="text-ink" />
                </div>
                <span className="absolute right-3 top-3 grid h-9 w-9 scale-0 place-items-center rounded-full bg-maroon text-ivory transition group-hover:scale-100">
                  <Icon name="arrow" className="h-4 w-4 -rotate-45" />
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            className="fixed inset-0 z-[85] flex flex-col bg-maroon-deep/95 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.title.en}
            onClick={() => setOpen(null)}
          >
            <div className="flex items-center justify-between p-4 text-ivory">
              <span className="text-sm text-gold-soft">{open + 1} / {items.length}</span>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-ivory/10" aria-label="Close" onClick={() => setOpen(null)}>
                <Icon name="close" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => go(-1)} className="absolute left-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-ivory/10 text-ivory md:grid" aria-label="Previous">
                <Icon name="arrow" className="h-5 w-5 rotate-180" />
              </button>
              <AnimatePresence mode="wait">
                <motion.div
                  key={open}
                  className="relative aspect-[3/4] h-full max-h-[68vh] w-auto max-w-full overflow-hidden rounded-3xl"
                  style={{ background: palettes[current.palette].bg }}
                  initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: 3 }}
                  transition={{ duration: 0.4 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) go(1);
                    if (info.offset.x > 60) go(-1);
                  }}
                >
                  <div className="bandhani-soft absolute inset-0" />
                  <Art g={current} className="relative h-full w-full p-8" />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => go(1)} className="absolute right-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-ivory/10 text-ivory md:grid" aria-label="Next">
                <Icon name="arrow" className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 pb-8 text-center text-ivory" onClick={(e) => e.stopPropagation()}>
              <BiText t={current.title} className="font-gu text-2xl font-semibold" enClass="font-display italic text-gold-soft" />
              <a
                href={waLink(`નમસ્તે, મને આ ડિઝાઇન ગમી: ${current.title.gu} (${current.title.en}). વધુ માહિતી આપશો?`)}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-maroon-deep"
              >
                <Icon name="whatsapp" className="h-5 w-5" /> <span lang="gu">આ ડિઝાઇન જોઈએ છે</span> · I want this
              </a>
              <p className="mt-3 text-xs text-ivory/50 md:hidden">← <span lang="gu">સ્વાઇપ કરો</span> · swipe →</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
