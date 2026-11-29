"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import DressArt, { palettes } from "../DressArt";
import OpenNow from "../OpenNow";
import { BiText, Counter, Icon, Reveal, SectionTitle, Unfold } from "../ui";
import {
  gallery,
  mapsEmbed,
  mapsLink,
  marqueeItems,
  processSteps,
  services,
  site,
  telLink,
  testimonials,
  waLink,
  whyUs,
} from "@/content/site";

export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className={`relative z-10 -rotate-1 overflow-hidden border-y-2 border-dashed border-gold/60 py-4 ${reverse ? "bg-gold text-maroon-deep" : "bg-maroon text-ivory"}`}>
      <div className={`flex w-max animate-marquee gap-10 whitespace-nowrap ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-10 text-xl md:text-2xl">
            <span>
              <span lang="gu" className="font-gu font-semibold">{m.gu}</span>
              <span className="ml-3 font-display italic opacity-75">{m.en}</span>
            </span>
            <svg viewBox="0 0 20 20" className={`h-5 w-5 ${reverse ? "text-maroon" : "text-gold"}`} aria-hidden>
              <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Intro() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <Unfold className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-maroon">
            <div className="bandhani absolute inset-0 opacity-60" />
            <div className="stitch absolute inset-0 rounded-3xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-ivory">
              <div className="relative grid h-44 w-44 place-items-center md:h-52 md:w-52" aria-hidden>
                <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-gold/70" />
                <div className="absolute inset-4 rounded-full bg-ivory/10 ring-1 ring-gold/30" />
                <span lang="gu" className="relative font-gu text-7xl font-bold text-gold-soft md:text-8xl">પ</span>
              </div>
              <p lang="gu" className="mt-6 font-gu text-3xl font-bold">{site.owner.gu}</p>
              <p className="font-display text-xl italic text-gold-soft">{site.owner.en}</p>
              <p lang="gu" className="mt-1 text-sm text-ivory/70">માલિક અને માસ્ટર ટેલર · Owner & Master Tailor</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-3 rounded-2xl bg-gold px-5 py-4 text-maroon-deep shadow-xl md:-right-8">
            <p className="font-display text-4xl font-bold leading-none">{site.years}+</p>
            <p lang="gu" className="text-sm font-semibold">વર્ષનો અનુભવ</p>
          </div>
        </Unfold>

        <div>
          <SectionTitle center={false} kicker={{ gu: "અમારી ઓળખ", en: "Who we are" }} title={{ gu: "જામનગરના લેડીઝ ડ્રેસ સ્પેશિયાલિસ્ટ", en: "Jamnagar's ladies' dress specialist" }} />
          <Reveal>
            <p lang="gu" className="font-gu text-lg leading-relaxed text-ink/85">
              છેલ્લા {site.years} વર્ષથી <strong className="text-maroon">{site.owner.gu}</strong> અને તીર્થ ટેલર જામનગરની બહેનો માટે પરફેક્ટ
              ફિટિંગવાળા ડ્રેસ સીવી રહ્યા છે. રોજિંદા બ્લાઉઝથી લઈને લગ્નના લહેંગા સુધી — દરેક ટાંકામાં અનુભવ અને પ્રેમ છે.
            </p>
            <p className="mt-4 text-ink/65">
              For {site.years} years, {site.owner.en} and Teerth Tailor have stitched perfectly fitted outfits for the women of Jamnagar —
              from everyday blouses to bridal lehengas, with experience and love in every stitch.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-4 rounded-3xl bg-ivory p-6 shadow-[0_10px_40px_rgba(122,28,46,0.08)] stitch-maroon">
            <Counter to={site.years} suffix="+" label={{ gu: "વર્ષ", en: "Years" }} />
            <Counter to={site.customers} suffix="+" label={{ gu: "ગ્રાહકો", en: "Happy clients" }} />
            <Counter to={services.length} suffix="+" label={{ gu: "સેવાઓ", en: "Services" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="bandhani-soft absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle kicker={{ gu: "અમારી સેવાઓ", en: "What we stitch" }} title={{ gu: "દરેક પ્રસંગ માટે પરફેક્ટ ડ્રેસ", en: "The perfect outfit for every occasion" }} />
        <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 lg:grid-cols-3">
          {services.map((s, i) => {
            const p = palettes[s.palette];
            return (
              <Unfold key={s.slug} delay={(i % 3) * 0.12} className="w-[78%] shrink-0 snap-center sm:w-[45%] md:w-auto">
                <Link href={`/services/#${s.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-cream shadow-[0_10px_40px_rgba(122,28,46,0.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(122,28,46,0.18)]">
                  <div className="relative aspect-[4/3.6] overflow-hidden" style={{ background: p.bg }}>
                    <div className="bandhani-soft absolute inset-0" />
                    <DressArt kind={s.art} palette={s.palette} className="relative h-full w-full p-5 transition duration-700 group-hover:scale-110 group-hover:rotate-2" title={s.title.en} />
                    <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 font-display text-sm font-bold text-maroon">0{i + 1}</span>
                  </div>
                  <div className="relative p-6">
                    <div className="absolute inset-x-6 top-0 border-t-2 border-dashed border-gold/50" />
                    <BiText t={s.title} className="font-gu text-2xl font-semibold text-maroon" enClass="font-display italic text-ink" />
                    <p lang="gu" className="mt-3 line-clamp-2 text-sm text-ink/70">{s.desc.gu}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal">
                      <span lang="gu">વધુ જાણો</span> · Know more <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Unfold>
            );
          })}
        </div>
        <p className="mt-2 text-center text-xs text-ink/50 md:hidden">← <span lang="gu">સ્વાઇપ કરો</span> · swipe →</p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionTitle kicker={{ gu: "કેવી રીતે", en: "How it works" }} title={{ gu: "ચાર ટાંકામાં તમારો ડ્રેસ", en: "Your outfit in four stitches" }} />
      <div className="relative">
        {/* connecting thread */}
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute left-0 right-0 top-10 hidden h-10 w-full md:block" aria-hidden>
          <motion.path
            d="M60 20 C 200 -10, 300 50, 380 20 S 560 -10, 620 20 S 800 50, 940 20"
            fill="none"
            stroke="#E3A82B"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute bottom-0 left-[2.15rem] top-0 border-l-2 border-dashed border-gold/60 md:hidden" aria-hidden />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {processSteps.map((s, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <li className="flex gap-5 md:flex-col md:items-center md:text-center">
                <motion.div
                  whileInView={{ rotate: [0, -10, 10, 0] }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.25 }}
                  className="relative z-10 grid h-[4.3rem] w-[4.3rem] shrink-0 place-items-center rounded-full bg-maroon font-display text-3xl font-bold text-gold shadow-lg shadow-maroon/30 ring-8 ring-cream"
                >
                  {i + 1}
                  <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/60" />
                </motion.div>
                <div>
                  <BiText t={s.title} className="font-gu text-xl font-semibold text-maroon" enClass="text-ink" />
                  <p lang="gu" className="mt-2 text-sm text-ink/75">{s.desc.gu}</p>
                  <p className="text-xs text-ink/50">{s.desc.en}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const items = gallery.slice(0, 5);
  return (
    <section className="relative overflow-hidden bg-maroon py-24 text-ivory md:py-32">
      <div className="bandhani absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle light kicker={{ gu: "અમારું કામ", en: "Our work" }} title={{ gu: "ડિઝાઇન ગેલેરી", en: "Design Gallery" }} />
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:grid-rows-2 md:gap-5 md:px-0">
          {items.map((g, i) => {
            const p = palettes[g.palette];
            const big = i === 0;
            return (
              <Unfold key={i} delay={i * 0.08} className={`w-[70%] shrink-0 snap-center md:w-auto ${big ? "md:row-span-2" : ""}`}>
                <div className="group relative h-full min-h-72 overflow-hidden rounded-3xl" style={{ background: p.bg }}>
                  <div className="bandhani-soft absolute inset-0" />
                  <DressArt kind={g.art} palette={g.palette} className={`relative mx-auto h-72 w-full px-6 pb-16 pt-4 transition duration-700 group-hover:scale-105 ${big ? "md:h-full" : ""}`} title={g.title.en} />
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-ivory px-4 py-2.5 text-maroon shadow-md">
                    <BiText t={g.title} className="font-gu text-base font-semibold" enClass="text-ink" />
                  </div>
                </div>
              </Unfold>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery/" className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-medium text-maroon-deep shadow-xl transition hover:-translate-y-1">
            <span lang="gu" className="font-gu font-semibold">બધી ડિઝાઇન જુઓ</span> · View all <Icon name="arrow" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionTitle kicker={{ gu: "શા માટે અમે?", en: "Why choose us" }} title={{ gu: "ભરોસો જે દરેક ટાંકામાં દેખાય", en: "Trust you can see in every stitch" }} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {whyUs.map((w, i) => (
          <Reveal key={i} delay={(i % 3) * 0.1}>
            <motion.div
              whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
              className="group relative h-full overflow-hidden rounded-3xl bg-ivory p-5 shadow-[0_10px_40px_rgba(122,28,46,0.07)] stitch-maroon md:p-8"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-rose/40 transition group-hover:scale-150" />
              <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-maroon text-gold md:h-14 md:w-14">
                <Icon name={w.icon} className="h-6 w-6 md:h-7 md:w-7" />
              </div>
              <BiText t={w.title} className="relative mt-5 font-gu text-lg font-semibold text-maroon md:text-xl" enClass="text-ink" />
              <p lang="gu" className="relative mt-2 text-sm text-ink/70">{w.desc.gu}</p>
              <p className="relative hidden text-xs text-ink/50 md:block">{w.desc.en}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];
  return (
    <section className="relative overflow-hidden bg-rose/40 py-24 md:py-32">
      <div className="bandhani-soft absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <SectionTitle kicker={{ gu: "ગ્રાહકોનો પ્રેમ", en: "Customer love" }} title={{ gu: "અમારી બહેનો શું કહે છે", en: "What our customers say" }} />
        <div className="relative min-h-[16rem] rounded-[2rem] bg-ivory p-8 shadow-xl stitch-maroon md:p-12">
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-display text-8xl leading-none text-gold">“</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) setI((v) => (v + 1) % testimonials.length);
                if (info.offset.x > 50) setI((v) => (v - 1 + testimonials.length) % testimonials.length);
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <p lang="gu" className="font-gu text-xl leading-relaxed text-ink md:text-2xl">{t.text.gu}</p>
              <p className="mt-3 font-display text-lg italic text-ink/60">{t.text.en}</p>
              <div className="mt-6 text-gold" aria-label="5 stars">★★★★★</div>
              <p lang="gu" className="mt-1 font-gu font-semibold text-maroon">— {t.name.gu}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Review ${k + 1}`}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-maroon" : "w-2.5 bg-maroon/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FestiveBanner() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-maroon via-maroon-dark to-maroon-deep p-8 text-ivory md:p-14">
          <div className="bandhani absolute inset-0 opacity-40" aria-hidden />
          <div className="stitch absolute inset-0 rounded-[2rem]" aria-hidden />
          {/* hanging diyas / tassels */}
          <div className="absolute right-6 top-0 hidden gap-6 md:flex" aria-hidden>
            {[0, 1, 2].map((k) => (
              <motion.div
                key={k}
                className="flex origin-top flex-col items-center"
                animate={{ rotate: [-6, 6, -6] }}
                transition={{ duration: 3 + k, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="h-16 w-px bg-gold/70" style={{ height: 40 + k * 22 }} />
                <span className="h-5 w-5 rotate-45 rounded-sm bg-gold" />
                <span className="mt-1 h-6 w-1 rounded-full bg-rose" />
              </motion.div>
            ))}
          </div>
          <div className="relative grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
                <span lang="gu">તહેવાર અને લગ્નસરા</span> · Festive & wedding season
              </p>
              <h3 lang="gu" className="mt-3 font-gu text-3xl font-bold leading-snug md:text-5xl">
                નવરાત્રી અને લગ્નના ઓર્ડર વહેલા આપો!
              </h3>
              <p className="mt-2 font-display text-xl italic text-gold-soft md:text-2xl">Book your Navratri & wedding orders early!</p>
              <p lang="gu" className="mt-4 text-ivory/80">સિઝનમાં ભીડ વધુ હોય છે — સમયસર ડિલિવરી માટે અત્યારે જ સંપર્ક કરો.</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href={waLink("નમસ્તે, મારે તહેવાર/લગ્ન માટે ડ્રેસ સિવડાવવો છે. / Hello, I want to book a festive/wedding order.")} target="_blank" rel="noopener" className="flex items-center justify-center gap-3 rounded-2xl bg-gold py-4 font-semibold text-maroon-deep transition hover:-translate-y-1">
                <Icon name="whatsapp" className="h-5 w-5" /> <span lang="gu">WhatsApp પર બુક કરો</span>
              </a>
              <a href={telLink} className="flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gold/60 py-4 font-semibold transition hover:bg-ivory/10">
                <Icon name="phone" className="h-5 w-5" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function VisitUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SectionTitle kicker={{ gu: "અમને મળો", en: "Visit the shop" }} title={{ gu: "ખંભાળિયા ગેટ, જામનગર", en: "Khambhaliya Gate, Jamnagar" }} />
      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="flex flex-col gap-4 rounded-3xl bg-ivory p-7 shadow-[0_10px_40px_rgba(122,28,46,0.08)] stitch-maroon md:p-9">
          <OpenNow />
          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-maroon text-gold"><Icon name="pin" className="h-5 w-5" /></span>
            <div>
              <p lang="gu" className="font-gu font-semibold text-maroon">{site.address.gu}</p>
              <p className="text-sm text-ink/60">{site.address.en}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-maroon text-gold"><Icon name="clock" className="h-5 w-5" /></span>
            <div className="text-sm">
              <p lang="gu" className="font-gu font-semibold text-maroon">{site.hoursText.weekdays.gu}</p>
              <p className="text-ink/60">{site.hoursText.weekdays.en}</p>
              <p lang="gu" className="mt-2 font-gu font-semibold text-maroon">{site.hoursText.sunday.gu}</p>
              <p className="text-ink/60">{site.hoursText.sunday.en}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-maroon text-gold"><Icon name="phone" className="h-5 w-5" /></span>
            <a href={telLink} className="self-center font-display text-2xl font-bold text-maroon">{site.phoneDisplay}</a>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-2xl bg-maroon py-3.5 font-medium text-ivory">
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
            </a>
            <a href={mapsLink} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-2xl bg-gold py-3.5 font-medium text-maroon-deep">
              <Icon name="pin" className="h-5 w-5" /> <span lang="gu">રસ્તો</span>
            </a>
          </div>
        </Reveal>
        <Unfold className="min-h-80 overflow-hidden rounded-3xl shadow-xl">
          <iframe
            title="Teerth Tailor location map"
            src={mapsEmbed}
            className="h-full min-h-80 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Unfold>
      </div>
    </section>
  );
}
