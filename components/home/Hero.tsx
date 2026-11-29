"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SewingMachine from "../SewingMachine";
import { Icon } from "../ui";
import { site, waLink } from "@/content/site";


function Dupatta() {
  // Silk waves that breathe behind the hero.
  const waves = [
    { a: "M0 220 C 240 140, 480 300, 720 210 S 1200 120, 1440 220 V 400 H0Z", b: "M0 240 C 260 300, 520 150, 760 240 S 1180 300, 1440 200 V 400 H0Z", c: "#F3C9C4", o: 0.55, d: 9 },
    { a: "M0 280 C 300 220, 560 340, 800 270 S 1220 210, 1440 290 V 400 H0Z", b: "M0 260 C 280 330, 600 220, 840 300 S 1240 330, 1440 250 V 400 H0Z", c: "#E3A82B", o: 0.35, d: 11 },
    { a: "M0 330 C 260 290, 620 380, 860 320 S 1260 300, 1440 340 V 400 H0Z", b: "M0 320 C 320 370, 560 300, 900 350 S 1220 360, 1440 320 V 400 H0Z", c: "#7A1C2E", o: 0.9, d: 13 },
  ];
  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[38vh] w-full md:h-[45vh]" aria-hidden>
      {waves.map((w, i) => (
        <motion.path
          key={i}
          d={w.a}
          fill={w.c}
          opacity={w.o}
          animate={{ d: [w.a, w.b, w.a] }}
          transition={{ duration: w.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

function SpinBadge() {
  const text = "LADIES DRESS SPECIALIST • લેડીઝ ડ્રેસ સ્પેશિયાલિસ્ટ • ";
  return (
    <div className="absolute -left-1 top-4 z-20 h-24 w-24 md:-left-10 md:top-6 md:h-36 md:w-36" aria-hidden>
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#FFFAF2" stroke="#7A1C2E" strokeWidth="1" strokeDasharray="3 3" />
        <text fontSize="9.2" fill="#7A1C2E" letterSpacing="1.2" fontWeight="600">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-2xl font-bold text-maroon md:text-3xl">{site.years}<span className="text-gold">+</span></span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);


  const name = "તીર્થ ટેલર";
  const letters = Array.from(new Intl.Segmenter("gu", { granularity: "grapheme" }).segment(name), (s) => s.segment);

  return (
    <section ref={ref} className="bandhani-soft relative flex min-h-[100svh] items-center overflow-hidden pb-40 pt-28 md:pb-24 md:pt-32">
      <Dupatta />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.15fr_1fr] md:px-8">
        <motion.div style={{ y: textY }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-dashed border-maroon/40 bg-ivory/70 px-4 py-1.5 text-sm text-maroon backdrop-blur"
          >
            <Icon name="needle" className="h-4 w-4 text-gold" />
            <span lang="gu">જામનગરમાં {site.years} વર્ષથી</span> · <span className="italic">since {site.years} years</span>
          </motion.p>

          <h1 className="relative">
            <span lang="gu" className="block font-gu text-[3.4rem] font-bold leading-[1.15] text-maroon sm:text-7xl lg:text-[6.2rem]">
              {letters.map((l, k) => (
                <motion.span
                  key={k}
                  className="inline-block"
                  initial={{ opacity: 0, y: 50, rotate: -8 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.55 + k * 0.07, type: "spring", stiffness: 160, damping: 14 }}
                >
                  {l === " " ? " " : l}
                </motion.span>
              ))}
            </span>
            {/* thread being sewn under the name */}
            <svg viewBox="0 0 420 30" className="-mt-1 h-6 w-[85%] max-w-md md:h-8" aria-hidden>
              <motion.path
                d="M4 18 C 60 4, 90 28, 140 16 S 230 4, 280 18 S 370 26, 416 10"
                fill="none"
                stroke="#E3A82B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="10 7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 1.6, ease: "easeInOut" }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-1 block font-display text-3xl font-medium italic text-ink/80 md:text-5xl"
            >
              Teerth Tailor
            </motion.span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}>
            <p lang="gu" className="mt-6 max-w-lg font-gu text-xl text-ink/85 md:text-2xl">
              દરેક ટાંકે વિશ્વાસ, <span className="text-maroon">દરેક ડ્રેસમાં નિખાર</span>
            </p>
            <p className="mt-1 max-w-lg text-base text-ink/60">Trust in every stitch, elegance in every dress.</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-3 rounded-full bg-maroon px-7 py-4 text-ivory shadow-xl shadow-maroon/30 transition hover:-translate-y-1 hover:bg-maroon-dark"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                <span className="leading-tight">
                  <span lang="gu" className="block font-gu font-semibold">ઓર્ડર / એપોઇન્ટમેન્ટ</span>
                  <span className="block text-xs opacity-75">Book on WhatsApp</span>
                </span>
              </a>
              <Link
                href="/gallery/"
                className="group inline-flex items-center gap-3 rounded-full border-2 border-dashed border-maroon/50 bg-ivory/70 px-7 py-4 text-maroon backdrop-blur transition hover:border-maroon"
              >
                <span className="leading-tight">
                  <span lang="gu" className="block font-gu font-semibold">ડિઝાઇન જુઓ</span>
                  <span className="block text-xs opacity-75">See our work</span>
                </span>
                <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: artY }} className="relative mx-auto w-full max-w-[22rem] md:max-w-md">
          <SpinBadge />
          {/* Temple-arch frame (jharokha) */}
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 40px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 40px)" }}
            transition={{ delay: 0.4, duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
            className="relative aspect-square overflow-hidden rounded-[40px] bg-gradient-to-b from-rose/70 via-ivory to-gold-soft/60 shadow-2xl shadow-maroon/20"
          >
            <div className="bandhani-soft absolute inset-0" />
            <div className="absolute inset-3 rounded-[32px] border-2 border-dashed border-maroon/25" />
            <div className="absolute inset-0 grid place-items-center px-3">
              <SewingMachine />
            </div>
          </motion.div>

          {/* floating tailor tools */}
          <div className="absolute -right-3 top-1/4 z-20 hidden md:grid h-14 w-14 animate-float place-items-center rounded-full bg-ivory shadow-lg md:-right-8" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-7 w-7"><g fill="none" stroke="#7A1C2E" strokeWidth="1.8" strokeLinecap="round"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.1 8.1 L20 18 M8.1 15.9 L20 6" /></g></svg>
          </div>
          <div className="absolute -right-1 bottom-1/4 z-20 hidden md:grid h-12 w-12 animate-float place-items-center rounded-full bg-gold shadow-lg [animation-delay:-2s] md:-right-6" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-6 w-6"><g fill="#4E0F1C"><circle cx="9" cy="9" r="1.6" /><circle cx="15" cy="9" r="1.6" /><circle cx="9" cy="15" r="1.6" /><circle cx="15" cy="15" r="1.6" /></g><circle cx="12" cy="12" r="9" fill="none" stroke="#4E0F1C" strokeWidth="1.5" /></svg>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-ivory md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-hidden
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px border-l-2 border-dashed border-gold" />
      </motion.div>
    </section>
  );
}
