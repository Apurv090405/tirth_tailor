"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

function isOpen(): boolean {
  // Always compute in India time, wherever the visitor is.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const now = Number(get("hour")) * 60 + Number(get("minute"));
  const slots = day === "Sun" ? site.hours.sunday : site.hours.weekdays;
  return slots.some(([a, b]) => now >= toMin(a) && now < toMin(b));
}

export default function OpenNow({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOpen(isOpen());
    const id = setInterval(() => setOpen(isOpen()), 60_000);
    return () => clearInterval(id);
  }, []);
  if (open === null) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        open ? "bg-emerald-600/15 text-emerald-700" : light ? "bg-ivory/10 text-rose" : "bg-maroon/10 text-maroon"
      } ${open && light ? "!text-emerald-300 !bg-emerald-400/15" : ""}`}
    >
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-rose"}`} />
      </span>
      <span lang="gu">{open ? "હમણાં ખુલ્લું" : "હમણાં બંધ"}</span> · {open ? "Open now" : "Closed now"}
    </span>
  );
}
