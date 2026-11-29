import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DressArt, { palettes } from "@/components/DressArt";
import { BiText, Icon, Reveal, SectionTitle, Unfold } from "@/components/ui";
import { FestiveBanner } from "@/components/home/Sections";
import { services, waLink } from "@/content/site";

export const metadata: Metadata = { title: "સેવાઓ · Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={{ gu: "અમારી સેવાઓ", en: "Our Services" }}
        sub={{ gu: "બ્લાઉઝથી બ્રાઇડલ લહેંગા સુધી — લેડીઝ ડ્રેસની દરેક સિલાઈ એક જ જગ્યાએ.", en: "From blouses to bridal lehengas — every ladies' outfit under one roof." }}
        art="lehenga"
        palette={3}
      />

      {/* quick picker: tap a tile to jump to that service */}
      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-8 md:pt-16">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
          {services.map((s) => {
            const p = palettes[s.palette];
            return (
              <a key={s.slug} href={`#${s.slug}`} className="group flex flex-col items-center gap-2 rounded-2xl bg-ivory p-2.5 text-center shadow-sm stitch-maroon transition hover:-translate-y-1">
                <span className="block aspect-square w-full overflow-hidden rounded-xl" style={{ background: p.bg }}>
                  <DressArt kind={s.art} palette={s.palette} className="h-full w-full p-1.5 transition group-hover:scale-110" />
                </span>
                <span lang="gu" className="font-gu text-xs font-semibold leading-tight text-maroon">{s.title.gu}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 md:space-y-28 md:px-8 md:py-24">
        {services.map((s, i) => {
          const p = palettes[s.palette];
          const flip = i % 2 === 1;
          return (
            <article
              key={s.slug}
              id={s.slug}
              className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-ivory shadow-[0_10px_40px_rgba(122,28,46,0.08)] md:grid md:grid-cols-2 md:items-center md:gap-16 md:overflow-visible md:rounded-none md:bg-transparent md:shadow-none"
            >
              <Unfold className={flip ? "md:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden md:aspect-square md:rounded-[2.5rem]" style={{ background: p.bg }}>
                  <div className="bandhani-soft absolute inset-0" />
                  <div className="absolute inset-3 hidden rounded-[2rem] border-2 border-dashed md:block" style={{ borderColor: `${p.main}40` }} />
                  <DressArt kind={s.art} palette={s.palette} className="relative h-full w-full p-5 md:p-14" title={s.title.en} />
                  <span className="absolute right-4 top-3 font-display text-5xl font-bold opacity-20 md:right-6 md:top-6 md:text-7xl" style={{ color: p.main }}>
                    0{i + 1}
                  </span>
                </div>
              </Unfold>
              <Reveal className="p-6 md:p-0">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-teal">
                  <span lang="gu">સેવા</span> · Service 0{i + 1}
                </p>
                <BiText t={s.title} className="mt-2 font-gu text-3xl font-bold text-maroon md:text-5xl" enClass="font-display italic text-ink mt-1" />
                <div className="my-4 h-0 w-20 border-t-2 border-dashed border-gold md:my-5" />
                <p lang="gu" className="font-gu text-base text-ink/85 md:text-lg">{s.desc.gu}</p>
                <p className="mt-1.5 text-sm text-ink/60 md:text-base">{s.desc.en}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((pt, k) => (
                    <li key={k} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-maroon text-[0.65rem] text-gold">✓</span>
                      <span className="text-sm md:text-base">
                        <span lang="gu" className="font-gu font-semibold text-ink">{pt.gu}</span>
                        <span className="ml-2 text-ink/55">{pt.en}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={waLink(`નમસ્તે તીર્થ ટેલર, મારે ${s.title.gu} (${s.title.en}) સિવડાવવું છે. ભાવ અને વિગત જણાવશો?`)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3.5 font-medium text-ivory shadow-lg shadow-maroon/25 transition hover:-translate-y-1"
                  >
                    <Icon name="whatsapp" className="h-5 w-5" /> <span lang="gu">પૂછપરછ કરો</span> · Enquire
                  </a>
                  <span className="text-center text-sm text-maroon/80 sm:text-left">
                    <span lang="gu">ભાવ માટે સંપર્ક કરો</span> · Affordable rates
                  </span>
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>

      <section className="mx-auto max-w-4xl px-5 text-center">
        <SectionTitle kicker={{ gu: "ભાવ", en: "Pricing" }} title={{ gu: "ઉત્તમ કામ, વાજબી ભાવ", en: "Quality work, affordable rates" }} />
        <p lang="gu" className="font-gu text-lg text-ink/80">
          દરેક ડિઝાઇન અલગ હોય છે, એટલે ભાવ પણ કામ પ્રમાણે. ચોક્કસ ભાવ જાણવા અમને ફોન કે WhatsApp કરો.
        </p>
        <p className="mt-2 text-ink/60">Every design is different, so charges depend on the work. Call or WhatsApp us for an exact quote.</p>
      </section>

      <FestiveBanner />
    </>
  );
}
