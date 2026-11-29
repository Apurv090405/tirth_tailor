"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { Icon } from "./ui";
import { nav, site, telLink, waLink } from "@/content/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || path !== "/";
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-2 z-[60] transition-all duration-500 ${solid ? "px-3 md:px-6" : "px-0"}`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 transition-all duration-500 md:px-6 ${
            solid ? "rounded-full bg-ivory/85 shadow-[0_8px_30px_rgba(122,28,46,0.12)] backdrop-blur-md stitch-maroon" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label="તીર્થ ટેલર – Home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`group relative rounded-full px-3.5 py-1.5 text-center leading-tight transition-colors ${
                  isActive(n.href) ? "text-maroon" : "text-ink/75 hover:text-maroon"
                }`}
              >
                <span lang="gu" className="block font-gu text-[0.95rem] font-semibold">{n.gu}</span>
                <span className="block text-[0.62rem] uppercase tracking-[0.18em] opacity-70">{n.en}</span>
                {isActive(n.href) && (
                  <motion.span layoutId="nav-stitch" className="absolute inset-x-3 -bottom-0.5 border-t-2 border-dashed border-gold" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-medium text-ivory shadow-lg shadow-maroon/25 transition hover:-translate-y-0.5 hover:bg-maroon-dark sm:flex"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              <span lang="gu">ઓર્ડર આપો</span>
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-maroon text-ivory lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="bandhani fixed inset-0 z-[80] flex flex-col bg-maroon text-ivory"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <Logo light />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-ivory/10" aria-label="Close menu">
                <Icon name="close" />
              </button>
            </div>
            <nav className="mt-8 flex flex-1 flex-col gap-1 px-6" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
                >
                  <Link
                    href={n.href}
                    className={`flex items-baseline justify-between border-b border-dashed border-gold/30 py-3.5 ${isActive(n.href) ? "text-gold" : ""}`}
                  >
                    <span lang="gu" className="font-gu text-3xl font-semibold">{n.gu}</span>
                    <span className="text-xs uppercase tracking-[0.25em] text-gold-soft/80">{n.en}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="grid grid-cols-2 gap-3 p-6 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a href={telLink} className="flex items-center justify-center gap-2 rounded-2xl bg-ivory py-4 font-medium text-maroon">
                <Icon name="phone" className="h-5 w-5" /> <span lang="gu">ફોન કરો</span>
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-2xl bg-gold py-4 font-medium text-maroon-deep">
                <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
              </a>
              <p className="col-span-2 text-center text-sm text-gold-soft/80">{site.phoneDisplay}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
