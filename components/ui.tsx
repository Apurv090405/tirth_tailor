"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Bi } from "@/content/site";

/** Gujarati first, English beneath. */
export function BiText({ t, className = "", enClass = "", as: Tag = "span" }: { t: Bi; className?: string; enClass?: string; as?: "span" | "div" | "p" }) {
  return (
    <Tag className={className}>
      <span lang="gu" className="block">{t.gu}</span>
      <span lang="en" className={`block text-[0.78em] opacity-70 ${enClass}`}>{t.en}</span>
    </Tag>
  );
}

/** Fade + rise as it enters the viewport. */
export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Image / card that opens like fabric unfolding. */
export function Unfold({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const reduce = useReducedMotion();
  const shown = inView || reduce;
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setDone(true), (delay + 1.2) * 1000);
    return () => clearTimeout(t);
  }, [shown, delay]);
  const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
  return (
    <div ref={ref} className={className}>
    <div
      className="h-full"
      style={{
        clipPath: done ? "none" : shown ? "inset(0% 0% 0% 0% round 24px)" : "inset(0% 0% 100% 0% round 24px)",
        opacity: shown ? 1 : 0.4,
        transform: shown ? "perspective(900px) rotateX(0deg)" : "perspective(900px) rotateX(14deg)",
        transformOrigin: "top",
        transition: `clip-path 1.1s ${ease} ${delay}s, opacity 1.1s ${ease} ${delay}s, transform 1.1s ${ease} ${delay}s`,
      }}
    >
      {children}
    </div>
    </div>
  );
}

/** Bilingual section heading with bandhani dot bloom and a self-stitching underline. */
export function SectionTitle({ kicker, title, light = false, center = true }: { kicker?: Bi; title: Bi; light?: boolean; center?: boolean }) {
  const dots = Array.from({ length: 9 });
  return (
    <div className={`relative mb-10 md:mb-14 ${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      <div aria-hidden className={`pointer-events-none absolute -top-6 ${center ? "left-1/2 -translate-x-1/2" : "left-0"} flex gap-2`}>
        {dots.map((_, i) => (
          <motion.span
            key={i}
            className="block h-1.5 w-1.5 rounded-full bg-gold"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * Math.abs(i - 4), type: "spring", stiffness: 400, damping: 12 }}
          />
        ))}
      </div>
      {kicker && (
        <p className={`mb-3 text-xs font-medium uppercase tracking-[0.25em] ${light ? "text-gold-soft" : "text-teal"}`}>
          <span lang="gu">{kicker.gu}</span> · <span>{kicker.en}</span>
        </p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`font-display text-balance text-4xl font-semibold leading-tight md:text-6xl ${light ? "text-ivory" : "text-maroon"}`}
      >
        <span lang="gu" className="block font-gu text-[0.82em]">{title.gu}</span>
        <span className={`block italic ${light ? "text-gold-soft" : "text-ink/70"} text-[0.62em] font-medium`}>{title.en}</span>
      </motion.h2>
      <svg viewBox="0 0 240 14" className={`mt-4 h-3.5 w-48 ${center ? "mx-auto" : ""}`} aria-hidden>
        <motion.path
          d="M2 7 Q 30 1 60 7 T 120 7 T 180 7 T 238 7"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="2"
          strokeDasharray="6 5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
        />
      </svg>
    </div>
  );
}

/** Dashed line that a pair of scissors "cuts" as it scrolls into view. */
export function ScissorDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className="relative mx-auto my-2 h-10 max-w-6xl overflow-hidden px-6" aria-hidden>
      <div className={`absolute left-6 right-6 top-1/2 border-t-2 border-dashed ${dark ? "border-gold/40" : "border-maroon/25"}`} />
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        initial={{ left: "-5%" }}
        whileInView={{ left: "102%" }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: "easeInOut" }}
      >
        <motion.svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          animate={{ rotate: [0, -14, 0] }}
          transition={{ duration: 0.35, repeat: 7 }}
        >
          <g fill="none" stroke={dark ? "#F6D68B" : "#7A1C2E"} strokeWidth="1.8" strokeLinecap="round">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M8.1 8.1 L20 18 M8.1 15.9 L20 6 M14 12 L14 12" />
          </g>
        </motion.svg>
      </motion.div>
    </div>
  );
}

/** Count-up number with a stitched underline. */
export function Counter({ to, suffix = "", label }: { to: number; suffix?: string; label: Bi }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setVal(to); return; }
    const c = animate(0, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <div ref={ref} className="text-center">
      <div className="whitespace-nowrap font-display text-[1.9rem] font-bold leading-tight text-maroon sm:text-5xl md:text-6xl">
        {val.toLocaleString("en-IN")}
        <span className="text-gold">{suffix}</span>
      </div>
      <div className="mx-auto my-2 h-0 w-16 border-t-2 border-dashed border-gold" />
      <BiText t={label} className="text-sm font-medium text-ink/80" />
    </div>
  );
}

export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    phone: <path {...common} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
    whatsapp: (
      <>
        <path {...common} d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path {...common} d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </>
    ),
    pin: (
      <>
        <path {...common} d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
        <circle {...common} cx="12" cy="9.5" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle {...common} cx="12" cy="12" r="9" />
        <path {...common} d="M12 7v5l3 2" />
      </>
    ),
    years: <path {...common} d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />,
    fit: (
      <>
        <path {...common} d="M3 8h18v8H3z" />
        <path {...common} d="M7 8v3M11 8v4M15 8v3M19 8v4" />
      </>
    ),
    spark: <path {...common} d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
    rupee: <path {...common} d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l9 7" />,
    heart: <path {...common} d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z" />,
    needle: (
      <>
        <path {...common} d="M4 20 19 5" />
        <ellipse {...common} cx="19.5" cy="4.5" rx="1" ry="2" transform="rotate(45 19.5 4.5)" />
      </>
    ),
    arrow: <path {...common} d="M5 12h14M13 6l6 6-6 6" />,
    menu: <path {...common} d="M4 7h16M4 12h16M4 17h10" />,
    close: <path {...common} d="M6 6l12 12M18 6 6 18" />,
    instagram: (
      <>
        <rect {...common} x="3" y="3" width="18" height="18" rx="5" />
        <circle {...common} cx="12" cy="12" r="4" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}
