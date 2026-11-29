"use client";

import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Measuring-tape scroll progress bar. */
export function TapeProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden
      className="tape fixed left-0 right-0 top-0 z-[70] h-2 origin-left shadow-sm"
      style={{ scaleX }}
    />
  );
}

/** Desktop-only needle cursor that trails a golden thread. */
export function NeedleCursor() {
  const needle = useRef<SVGSVGElement>(null);
  const thread = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    document.documentElement.classList.add("needle-on");

    const pts: { x: number; y: number }[] = [];
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let hover = false;
    let id = 0;

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a, button, [role=button], summary, label");
    };
    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.35;
      pos.y += (mouse.y - pos.y) * 0.35;
      pts.unshift({ x: pos.x, y: pos.y });
      if (pts.length > 22) pts.pop();
      if (needle.current) {
        needle.current.style.transform = `translate(${pos.x - 2}px, ${pos.y - 30}px) rotate(${hover ? 20 : 0}deg) scale(${hover ? 1.2 : 1})`;
      }
      if (thread.current) {
        thread.current.setAttribute("points", pts.map((p) => `${p.x + 18},${p.y - 26}`).join(" "));
      }
      id = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    id = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(id);
      document.documentElement.classList.remove("needle-on");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block">
      <svg className="absolute inset-0 h-full w-full">
        <polyline ref={thread} fill="none" stroke="#E3A82B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      </svg>
      <svg ref={needle} width="34" height="34" viewBox="0 0 34 34" className="absolute left-0 top-0 origin-bottom-left transition-[scale]">
        <path d="M2 32 L30 4" stroke="#5b5f66" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M2 32 L30 4" stroke="#d9dce0" strokeWidth="1" strokeLinecap="round" />
        <ellipse cx="28.5" cy="5.5" rx="0.9" ry="2.6" transform="rotate(45 28.5 5.5)" fill="#7A1C2E" />
      </svg>
    </div>
  );
}
