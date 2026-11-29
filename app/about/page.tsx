import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BiText, Counter, Reveal, SectionTitle, Unfold } from "@/components/ui";
import DressArt from "@/components/DressArt";
import { FestiveBanner, Marquee } from "@/components/home/Sections";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "અમારા વિશે · About" };

const journey = [
  {
    tag: { gu: "26 વર્ષ પહેલાં", en: "26 years ago" },
    title: { gu: "એક સિલાઈ મશીનથી શરૂઆત", en: "It began with one sewing machine" },
    text: {
      gu: "પરેશભાઈએ જામનગરમાં નાની દુકાનથી લેડીઝ ટેલરિંગની શરૂઆત કરી — એક જ સપનું: દરેક બહેનને પરફેક્ટ ફિટિંગ.",
      en: "Pareshbhai started ladies' tailoring from a small shop in Jamnagar with one dream: a perfect fit for every woman.",
    },
  },
  {
    tag: { gu: "વર્ષો સાથે", en: "Over the years" },
    title: { gu: "ભરોસો અને ઓળખ", en: "Trust and a name" },
    text: {
      gu: "ગ્રાહકો ગ્રાહકો લાવ્યા — મમ્મીથી દીકરી સુધી, પેઢી દર પેઢી લોકો તીર્થ ટેલર પાસે આવતા થયા.",
      en: "Customers brought customers — mothers, then daughters, generation after generation.",
    },
  },
  {
    tag: { gu: "5000+ ગ્રાહકો", en: "5000+ customers" },
    title: { gu: "દરેક પ્રસંગના સાથી", en: "Part of every celebration" },
    text: {
      gu: "નવરાત્રીની ચણિયા ચોળીથી લઈને લગ્નના લહેંગા સુધી — હજારો ખુશીના પ્રસંગોમાં અમારો ટાંકો.",
      en: "From Navratri chaniya cholis to wedding lehengas — our stitches in thousands of happy moments.",
    },
  },
  {
    tag: { gu: "આજે", en: "Today" },
    title: { gu: "અનુભવ + નવી ડિઝાઇન", en: "Experience meets new design" },
    text: {
      gu: "26 વર્ષના અનુભવ સાથે આજની ટ્રેન્ડી ડિઝાઇન — એ જ કાળજી, એ જ પ્રેમ, વાજબી ભાવે.",
      en: "26 years of experience with today's trendy designs — same care, same love, at affordable rates.",
    },
  },
];

const values = [
  { title: { gu: "ચોકસાઈ", en: "Precision" }, text: { gu: "માપમાં અડધા ઇંચની પણ ભૂલ નહીં.", en: "Not even half an inch off." } },
  { title: { gu: "સમયપાલન", en: "Punctuality" }, text: { gu: "આપેલું વચન, આપેલી તારીખ.", en: "A promise kept, a date kept." } },
  { title: { gu: "પ્રામાણિકતા", en: "Honesty" }, text: { gu: "વાજબી ભાવ, કોઈ છુપા ચાર્જ નહીં.", en: "Fair rates, no hidden charges." } },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={{ gu: "અમારા વિશે", en: "About Us" }}
        sub={{ gu: "26 વર્ષથી જામનગરની બહેનોના ભરોસાનું નામ — તીર્થ ટેલર.", en: "For 26 years, a name the women of Jamnagar trust." }}
        art="anarkali"
        palette={3}
      />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-[1fr_1.2fr]">
          <Unfold>
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-gold-soft/60">
              <div className="bandhani-soft absolute inset-0" />
              <div className="absolute inset-4 rounded-[2rem] border-2 border-dashed border-maroon/25" />
              <div className="absolute inset-0 grid grid-cols-2 gap-2 p-10">
                <DressArt kind="blouse" palette={0} className="h-full w-full" />
                <DressArt kind="choli" palette={1} className="h-full w-full" />
                <DressArt kind="kurti" palette={4} className="h-full w-full" />
                <DressArt kind="frock" palette={2} className="h-full w-full" />
              </div>
            </div>
          </Unfold>
          <div>
            <SectionTitle center={false} kicker={{ gu: "માલિકનો સંદેશ", en: "From the owner" }} title={{ gu: "દરેક ડ્રેસ મારા માટે ખાસ છે", en: "Every outfit is special to me" }} />
            <Reveal>
              <blockquote className="relative rounded-3xl bg-ivory p-7 shadow-[0_10px_40px_rgba(122,28,46,0.08)] stitch-maroon">
                <span className="absolute -top-6 left-6 font-display text-7xl leading-none text-gold">“</span>
                <p lang="gu" className="font-gu text-lg leading-relaxed text-ink/85">
                  જ્યારે કોઈ બહેન પોતાના ખાસ પ્રસંગ માટે અમારો સીવેલો ડ્રેસ પહેરીને ખુશ થાય, ત્યારે એ જ અમારી સાચી કમાણી છે. છેલ્લા 26
                  વર્ષથી હું દરેક ડ્રેસને એ જ કાળજીથી સીવું છું, જાણે મારા પરિવાર માટે સીવતો હોઉં.
                </p>
                <p className="mt-4 text-ink/60">
                  When a woman wears an outfit we stitched for her special day and smiles — that is our true reward. For 26 years I have stitched
                  every outfit with the same care, as if it were for my own family.
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-gold" />
                  <span>
                    <span lang="gu" className="block font-gu text-xl font-bold text-maroon">{site.owner.gu}</span>
                    <span className="text-sm text-ink/60">{site.owner.en} · Owner, Teerth Tailor</span>
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="relative mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <SectionTitle kicker={{ gu: "અમારી સફર", en: "Our journey" }} title={{ gu: "એક ટાંકાથી 26 વર્ષની સફર", en: "From one stitch to 26 years" }} />
        <div className="relative">
          <div className="absolute bottom-0 left-5 top-0 border-l-2 border-dashed border-gold md:left-1/2" aria-hidden />
          <div className="space-y-12">
            {journey.map((j, i) => (
              <Reveal key={i} delay={0.05}>
                <div className={`relative flex md:items-center ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                  <span className="absolute left-5 top-6 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-maroon ring-4 ring-gold/50 md:left-1/2" />
                  <div className={`ml-12 w-full md:ml-0 md:w-1/2 ${i % 2 ? "md:pl-12" : "md:pr-12"}`}>
                    <div className="rounded-3xl bg-ivory p-6 shadow-[0_10px_40px_rgba(122,28,46,0.08)] stitch-maroon md:p-8">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-teal">
                        <span lang="gu">{j.tag.gu}</span> · {j.tag.en}
                      </p>
                      <BiText t={j.title} className="mt-2 font-gu text-2xl font-semibold text-maroon" enClass="font-display italic text-ink" />
                      <p lang="gu" className="mt-3 text-ink/80">{j.text.gu}</p>
                      <p className="mt-1 text-sm text-ink/55">{j.text.en}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-5">
          <Counter to={site.years} suffix="+" label={{ gu: "વર્ષનો અનુભવ", en: "Years experience" }} />
          <Counter to={site.customers} suffix="+" label={{ gu: "ખુશ ગ્રાહકો", en: "Happy customers" }} />
          <Counter to={100} suffix="%" label={{ gu: "લેડીઝ સ્પેશિયાલિસ્ટ", en: "Ladies specialist" }} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionTitle kicker={{ gu: "અમારા મૂલ્યો", en: "Our values" }} title={{ gu: "જે અમને અલગ બનાવે છે", en: "What makes us different" }} />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-maroon p-8 text-ivory">
                <div className="bandhani absolute inset-0 opacity-30" aria-hidden />
                <span className="relative font-display text-6xl font-bold text-gold/80">0{i + 1}</span>
                <BiText t={v.title} className="relative mt-2 font-gu text-2xl font-semibold" enClass="font-display italic text-gold-soft" />
                <p lang="gu" className="relative mt-3 text-ivory/85">{v.text.gu}</p>
                <p className="relative text-sm text-ivory/55">{v.text.en}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FestiveBanner />
    </>
  );
}
