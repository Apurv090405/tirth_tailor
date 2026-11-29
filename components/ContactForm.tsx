"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { BiText, Icon, SectionTitle } from "./ui";
import { faqs, services, waLink } from "@/content/site";

export function BookingForm() {
  const [f, setF] = useState({ name: "", service: services[0].title.gu, date: "", message: "" });
  const set = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      "નમસ્તે તીર્થ ટેલર, મારે એપોઇન્ટમેન્ટ / ઓર્ડર આપવો છે. / I'd like to book an appointment.",
      f.name && `નામ / Name: ${f.name}`,
      `સેવા / Service: ${f.service}`,
      f.date && `તારીખ / Preferred date: ${f.date}`,
      f.message && `સંદેશ / Message: ${f.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  const input = "w-full rounded-xl border border-maroon/20 bg-cream px-4 py-3.5 outline-none transition focus:border-maroon focus:ring-2 focus:ring-gold/40";

  return (
    <form onSubmit={submit} className="relative rounded-[2rem] bg-ivory p-6 shadow-[0_10px_40px_rgba(122,28,46,0.1)] stitch-maroon md:p-10">
      <BiText t={{ gu: "એપોઇન્ટમેન્ટ બુક કરો", en: "Book an appointment" }} className="font-gu text-3xl font-bold text-maroon" enClass="font-display italic text-ink" />
      <p lang="gu" className="mt-2 text-sm text-ink/60">ફોર્મ ભરો — તમારો સંદેશ સીધો અમારા WhatsApp પર આવશે.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">નામ</span> · Name</span>
          <input required value={f.name} onChange={set("name")} className={input} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">સેવા</span> · Service</span>
          <select value={f.service} onChange={set("service")} className={`${input} font-gu`}>
            {services.map((s) => (
              <option key={s.slug} value={s.title.gu}>{s.title.gu} – {s.title.en}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">અનુકૂળ તારીખ</span> · Preferred date</span>
          <input type="date" value={f.date} onChange={set("date")} className={input} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">સંદેશ / ડિઝાઇન વિશે</span> · Message</span>
          <textarea rows={4} value={f.message} onChange={set("message")} className={input} />
        </label>
      </div>
      <button className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-maroon py-4 text-lg font-medium text-ivory shadow-lg shadow-maroon/30 transition hover:-translate-y-0.5 hover:bg-maroon-dark">
        <Icon name="whatsapp" className="h-6 w-6" /> <span lang="gu">WhatsApp પર મોકલો</span> · Send
      </button>
    </form>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 md:px-8">
      <SectionTitle kicker={{ gu: "પ્રશ્નો", en: "FAQ" }} title={{ gu: "વારંવાર પૂછાતા પ્રશ્નો", en: "Frequently asked questions" }} />
      <div className="space-y-3">
        {faqs.map((q, i) => {
          const on = open === i;
          return (
            <div key={i} className={`overflow-hidden rounded-2xl transition ${on ? "bg-maroon text-ivory" : "bg-ivory stitch-maroon"}`}>
              <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6">
                <BiText t={q.q} className="font-gu text-lg font-semibold" enClass={on ? "text-gold-soft" : "text-ink"} />
                <motion.span animate={{ rotate: on ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl ${on ? "bg-gold text-maroon-deep" : "bg-maroon text-ivory"}`}>
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                    <div className="mx-5 border-t border-dashed border-gold/50 pb-6 pt-4 md:mx-6">
                      <p lang="gu" className="text-ivory/90">{q.a.gu}</p>
                      <p className="mt-1 text-sm text-ivory/60">{q.a.en}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
