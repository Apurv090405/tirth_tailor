"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BiText, Icon } from "./ui";
import { measurements, services, waLink } from "@/content/site";

type Shape = { kind: "line"; d: string } | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number };

const marks: Record<string, Shape> = {
  shoulder: { kind: "line", d: "M60 82 L140 82" },
  bust: { kind: "ellipse", cx: 100, cy: 112, rx: 34, ry: 6 },
  underbust: { kind: "ellipse", cx: 100, cy: 127, rx: 30, ry: 5 },
  waist: { kind: "ellipse", cx: 100, cy: 147, rx: 25, ry: 5 },
  hip: { kind: "ellipse", cx: 100, cy: 186, rx: 35, ry: 6 },
  armhole: { kind: "ellipse", cx: 66, cy: 94, rx: 8, ry: 15 },
  sleeveLength: { kind: "line", d: "M58 84 L47 152" },
  sleeveRound: { kind: "ellipse", cx: 48, cy: 146, rx: 9, ry: 3.5 },
  frontNeck: { kind: "line", d: "M100 68 L100 102" },
  backNeck: { kind: "line", d: "M94 68 L94 90" },
  blouseLength: { kind: "line", d: "M120 82 L122 140" },
  topLength: { kind: "line", d: "M146 82 L156 300" },
  bottomLength: { kind: "line", d: "M168 147 L172 376" },
};

function Figure({ active }: { active: string | null }) {
  return (
    <svg viewBox="0 0 200 400" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="body" x1="0" x2="1">
          <stop offset="0" stopColor="#F3C9C4" />
          <stop offset="1" stopColor="#F8DCD7" />
        </linearGradient>
      </defs>
      {/* dress form / figure */}
      <circle cx="100" cy="40" r="18" fill="#E8BFB8" />
      <path d="M93 56 h14 v14 h-14z" fill="#E8BFB8" />
      <path
        d="M64 82 Q100 66 136 82 Q138 112 130 128 Q124 140 125 148 Q134 168 135 186 L142 376 L112 376 L104 220 L96 220 L88 376 L58 376 L65 186 Q66 168 75 148 Q76 140 70 128 Q62 112 64 82 Z"
        fill="url(#body)"
        stroke="#C98F88"
        strokeWidth="1"
      />
      <path d="M64 82 Q54 90 52 110 L44 196 L52 198 L62 120" fill="#EDC9C3" stroke="#C98F88" strokeWidth="1" />
      <path d="M136 82 Q146 90 148 110 L156 196 L148 198 L138 120" fill="#EDC9C3" stroke="#C98F88" strokeWidth="1" />
      {Object.entries(marks).map(([k, m]) => {
        const on = active === k;
        const common = {
          fill: "none",
          stroke: on ? "#7A1C2E" : "#E3A82B",
          strokeWidth: on ? 3.2 : 1.6,
          strokeDasharray: on ? "0" : "4 3",
          opacity: active && !on ? 0.25 : 1,
          style: { transition: "all .3s" },
        };
        return m.kind === "line" ? (
          <path key={k} d={m.d} {...common} strokeLinecap="round" />
        ) : (
          <ellipse key={k} cx={m.cx} cy={m.cy} rx={m.rx} ry={m.ry} {...common} />
        );
      })}
    </svg>
  );
}

export default function MeasureGuide() {
  const [active, setActive] = useState<string | null>("bust");
  const [vals, setVals] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [garment, setGarment] = useState(services[0].title.gu);
  const [unit, setUnit] = useState<"inch" | "cm">("inch");
  const [notes, setNotes] = useState("");

  const current = measurements.find((m) => m.key === active);

  const send = () => {
    const lines = measurements.filter((m) => vals[m.key]).map((m) => `• ${m.label.gu} (${m.label.en}): ${vals[m.key]} ${unit}`);
    const msg = [
      "નમસ્તે તીર્થ ટેલર, મારું માપ મોકલું છું / Sending my measurements:",
      name && `નામ / Name: ${name}`,
      `ડ્રેસ / Outfit: ${garment}`,
      " ",
      ...lines,
      notes && `\nનોંધ / Notes: ${notes}`,
    ]
      .filter((x): x is string => typeof x === "string" && x.length > 0)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  const filled = measurements.filter((m) => vals[m.key]).length;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <div className="mb-10 grid gap-4 rounded-3xl bg-ivory p-6 shadow-[0_10px_40px_rgba(122,28,46,0.08)] stitch-maroon md:grid-cols-3 md:p-8">
        {[
          { gu: "ઢીલું, ફિટ કપડું પહેરો", en: "Wear light, fitted clothes" },
          { gu: "ટેપ બહુ ટાઇટ કે ઢીલી ન રાખો", en: "Tape snug, not tight" },
          { gu: "કોઈની મદદ લો — વધુ ચોક્કસ માપ", en: "Ask someone to help — more accurate" },
        ].map((t, i) => (
          <div key={i} className="flex items-center gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold font-display text-xl font-bold text-maroon-deep">{i + 1}</span>
            <BiText t={t} className="font-gu font-semibold text-maroon" enClass="text-ink" />
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
        {/* Figure */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-ivory to-rose/40 p-4">
            <div className="bandhani-soft absolute inset-0" />
            <div className="relative mx-auto h-[22rem] w-auto md:h-[30rem]">
              <Figure active={active} />
            </div>
            {current && (
              <motion.div key={current.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative mt-3 rounded-2xl bg-maroon p-4 text-ivory">
                <p lang="gu" className="font-gu text-lg font-semibold">
                  {current.label.gu} <span className="font-sans text-sm font-normal text-gold-soft">· {current.label.en}</span>
                </p>
                <p lang="gu" className="text-sm text-ivory/85">{current.hint.gu}</p>
                <p className="text-xs text-ivory/60">{current.hint.en}</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Form */}
        <form
          className="rounded-[2rem] bg-ivory p-5 shadow-[0_10px_40px_rgba(122,28,46,0.08)] md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">તમારું નામ</span> · Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-maroon/20 bg-cream px-4 py-3 outline-none focus:border-maroon focus:ring-2 focus:ring-gold/40" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">ડ્રેસનો પ્રકાર</span> · Outfit</span>
              <select value={garment} onChange={(e) => setGarment(e.target.value)} className="w-full rounded-xl border border-maroon/20 bg-cream px-4 py-3 font-gu outline-none focus:border-maroon">
                {services.map((s) => (
                  <option key={s.slug} value={s.title.gu}>{s.title.gu} – {s.title.en}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-ink/60">
              <span lang="gu">ભરેલા</span> · Filled: <strong className="text-maroon">{filled}</strong> / {measurements.length}
            </p>
            <div className="flex rounded-full bg-cream p-1 text-sm">
              {(["inch", "cm"] as const).map((u) => (
                <button type="button" key={u} onClick={() => setUnit(u)} className={`rounded-full px-4 py-1.5 transition ${unit === u ? "bg-maroon text-ivory" : "text-maroon"}`}>
                  {u === "inch" ? "ઇંચ / inch" : "સેમી / cm"}
                </button>
              ))}
            </div>
          </div>
          <div className="tape mt-3 h-2 rounded-full" style={{ width: `${Math.max(4, (filled / measurements.length) * 100)}%`, transition: "width .4s" }} aria-hidden />

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
            {measurements.map((m) => (
              <label
                key={m.key}
                className={`block rounded-2xl border-2 p-3 transition ${active === m.key ? "border-maroon bg-rose/20" : "border-dashed border-maroon/15"}`}
                onMouseEnter={() => setActive(m.key)}
              >
                <span lang="gu" className="block font-gu text-sm font-semibold text-maroon">{m.label.gu}</span>
                <span className="block text-[0.7rem] text-ink/55">{m.label.en}</span>
                <span className="mt-1.5 flex items-center gap-1">
                  <input
                    inputMode="decimal"
                    value={vals[m.key] ?? ""}
                    onFocus={() => setActive(m.key)}
                    onChange={(e) => setVals((v) => ({ ...v, [m.key]: e.target.value.replace(/[^0-9.]/g, "") }))}
                    className="w-full rounded-lg bg-cream px-2.5 py-2 text-lg font-semibold text-ink outline-none focus:ring-2 focus:ring-gold/50"
                    placeholder="0"
                  />
                  <span className="text-xs text-ink/50">{unit}</span>
                </span>
              </label>
            ))}
          </div>

          <label className="mt-5 block">
            <span className="mb-1.5 block text-sm font-medium text-maroon"><span lang="gu">ખાસ નોંધ (ડિઝાઇન, નેક, બાંય...)</span> · Notes</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full rounded-xl border border-maroon/20 bg-cream px-4 py-3 outline-none focus:border-maroon" />
          </label>

          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-maroon py-4 text-lg font-medium text-ivory shadow-lg shadow-maroon/30 transition hover:-translate-y-0.5 hover:bg-maroon-dark">
            <Icon name="whatsapp" className="h-6 w-6" /> <span lang="gu">WhatsApp પર માપ મોકલો</span>
          </button>
          <p className="mt-3 text-center text-xs text-ink/50">
            <span lang="gu">તમારું માપ ક્યાંય સેવ થતું નથી — સીધું WhatsApp પર જાય છે.</span> Nothing is stored; it goes straight to WhatsApp.
          </p>
        </form>
      </div>
    </section>
  );
}
