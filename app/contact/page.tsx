import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BookingForm, Faq } from "@/components/ContactForm";
import { VisitUs } from "@/components/home/Sections";
import { Icon, Reveal } from "@/components/ui";
import { site, telLink, waLink } from "@/content/site";

export const metadata: Metadata = { title: "સંપર્ક · Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={{ gu: "સંપર્ક કરો", en: "Contact Us" }}
        sub={{ gu: "ફોન કરો, WhatsApp કરો અથવા દુકાને પધારો — અમે તમારી રાહ જોઈએ છીએ.", en: "Call, WhatsApp or visit the shop — we look forward to seeing you." }}
        art="gown"
        palette={2}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-4">
            <Reveal>
              <a href={telLink} className="group flex items-center gap-5 rounded-3xl bg-maroon p-6 text-ivory shadow-xl transition hover:-translate-y-1">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold text-maroon-deep"><Icon name="phone" className="h-7 w-7" /></span>
                <span>
                  <span lang="gu" className="block font-gu text-sm text-gold-soft">ફોન કરો · Call us</span>
                  <span className="block font-display text-3xl font-bold">{site.phoneDisplay}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <a href={waLink()} target="_blank" rel="noopener" className="group flex items-center gap-5 rounded-3xl bg-teal p-6 text-ivory shadow-xl transition hover:-translate-y-1">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ivory text-teal"><Icon name="whatsapp" className="h-7 w-7" /></span>
                <span>
                  <span lang="gu" className="block font-gu text-sm text-ivory/80">WhatsApp પર ડિઝાઇન મોકલો</span>
                  <span className="block font-display text-2xl font-bold">Chat on WhatsApp</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-3xl bg-ivory p-6 stitch-maroon">
                <p lang="gu" className="font-gu text-lg font-semibold text-maroon">{site.owner.gu}</p>
                <p className="text-sm text-ink/60">{site.owner.en} · Owner</p>
                <p lang="gu" className="mt-3 text-sm text-ink/75">ભાવ માટે સંપર્ક કરો — અમારા ભાવ વાજબી છે.</p>
                <p className="text-xs text-ink/50">Contact us for pricing — our rates are affordable.</p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <BookingForm />
          </Reveal>
        </div>
      </section>

      <VisitUs />
      <Faq />
    </>
  );
}
