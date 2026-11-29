"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import OpenNow from "./OpenNow";
import { Icon } from "./ui";
import { mapsLink, nav, services, site, telLink, waLink } from "@/content/site";

function Col({ title, children }: { title: { gu: string; en: string }; children: ReactNode }) {
  return (
    <details className="group border-b border-dashed border-gold/25 py-4 md:border-0 md:py-0" open>
      <summary className="flex cursor-pointer list-none items-baseline justify-between md:cursor-default">
        <h3 className="font-gu text-lg font-semibold text-gold">
          <span lang="gu">{title.gu}</span> <span className="ml-1 text-xs font-normal uppercase tracking-[0.2em] text-gold-soft/60">{title.en}</span>
        </h3>
        <span className="text-gold transition group-open:rotate-45 md:hidden">+</span>
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-24 text-ivory">
      {/* Scalloped stitched top edge */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full md:h-14" aria-hidden>
        <path
          d="M0 60 V30 Q 30 0 60 30 T 120 30 T 180 30 T 240 30 T 300 30 T 360 30 T 420 30 T 480 30 T 540 30 T 600 30 T 660 30 T 720 30 T 780 30 T 840 30 T 900 30 T 960 30 T 1020 30 T 1080 30 T 1140 30 T 1200 30 T 1260 30 T 1320 30 T 1380 30 T 1440 30 V60 Z"
          fill="#4E0F1C"
        />
        <motion.path
          d="M0 40 Q 30 12 60 40 T 120 40 T 180 40 T 240 40 T 300 40 T 360 40 T 420 40 T 480 40 T 540 40 T 600 40 T 660 40 T 720 40 T 780 40 T 840 40 T 900 40 T 960 40 T 1020 40 T 1080 40 T 1140 40 T 1200 40 T 1260 40 T 1320 40 T 1380 40 T 1440 40"
          fill="none"
          stroke="#E3A82B"
          strokeWidth="2"
          strokeDasharray="8 7"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative -mt-px bg-maroon-dark pb-10">
        <div className="bandhani pointer-events-none absolute inset-0 opacity-25" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 pt-10">
          <div className="grid gap-2 md:grid-cols-[1.4fr_1fr_1fr_1.4fr] md:gap-10">
            <div className="pb-6 md:pb-0">
              <Logo light />
              <p lang="gu" className="mt-5 font-gu text-lg text-ivory/90">દરેક ટાંકે વિશ્વાસ, દરેક ડ્રેસમાં નિખાર.</p>
              <p className="text-sm italic text-gold-soft/70">Trust in every stitch, elegance in every dress.</p>
              <p className="mt-5 text-sm text-ivory/70">
                <span lang="gu">માલિક: {site.owner.gu}</span>
                <br />
                Owner: {site.owner.en}
              </p>
              <p className="mt-3 inline-block rounded-full border border-dashed border-gold/50 px-3 py-1 text-xs text-gold-soft">
                <span lang="gu">{site.years}+ વર્ષનો અનુભવ</span> · {site.years}+ years
              </p>
            </div>

            <Col title={{ gu: "લિંક્સ", en: "Links" }}>
              <ul className="space-y-2.5 text-sm">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="group inline-flex items-center gap-2 text-ivory/80 hover:text-gold">
                      <span className="h-px w-3 bg-gold/60 transition-all group-hover:w-6" />
                      <span lang="gu">{n.gu}</span> <span className="text-ivory/45">/ {n.en}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Col>

            <Col title={{ gu: "સેવાઓ", en: "Services" }}>
              <ul className="space-y-2.5 text-sm">
                {services.slice(0, 7).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/#${s.slug}`} className="text-ivory/80 hover:text-gold">
                      <span lang="gu">{s.title.gu}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Col>

            <Col title={{ gu: "મુલાકાત લો", en: "Visit Us" }}>
              <div className="space-y-4 text-sm text-ivory/80">
                <a href={mapsLink} target="_blank" rel="noopener" className="flex gap-3 hover:text-gold">
                  <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>
                    <span lang="gu" className="block">{site.address.gu}</span>
                    <span className="block text-ivory/50">{site.address.en}</span>
                  </span>
                </a>
                <div className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>
                    <span lang="gu" className="block">{site.hoursText.weekdays.gu}</span>
                    <span lang="gu" className="block">{site.hoursText.sunday.gu}</span>
                    <span className="mt-2 block"><OpenNow light /></span>
                  </span>
                </div>
                <a href={telLink} className="flex items-center gap-3 font-medium text-ivory hover:text-gold">
                  <Icon name="phone" className="h-5 w-5 text-gold" /> {site.phoneDisplay}
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-medium text-maroon-deep transition hover:-translate-y-0.5"
                >
                  <Icon name="whatsapp" className="h-4 w-4" /> <span lang="gu">WhatsApp કરો</span>
                </a>
              </div>
            </Col>
          </div>

          <div className="tape mt-12 h-3 rounded-sm opacity-90" aria-hidden />
          <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center text-xs text-ivory/55 md:flex-row">
            <p>
              © {new Date().getFullYear()} <span lang="gu">તીર્થ ટેલર</span> · Teerth Tailor, Jamnagar
            </p>
            <p>
              <span lang="gu">પ્રેમ અને દોરાથી બનાવેલ</span> · Made with <span className="text-rose">♥</span> &amp; thread
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
