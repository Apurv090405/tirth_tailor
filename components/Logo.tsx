export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden>
        <circle cx="24" cy="24" r="23" fill="#7A1C2E" />
        <circle cx="24" cy="24" r="19.5" fill="none" stroke="#E3A82B" strokeWidth="1" strokeDasharray="2.2 2.2" />
        <text x="24" y="26.5" textAnchor="middle" fontSize="12.5" fontFamily="Noto Serif Gujarati, serif" fontWeight="700" fill="#F6D68B">
          તીર્થ
        </text>
        {/* needle with thread under the name */}
        <path d="M12 33.5 L34 33.5" stroke="#E8E8E8" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="32.6" cy="33.5" rx="1.4" ry="0.5" fill="#7A1C2E" />
        <path d="M32.6 33.5 C 38 33.5, 38 28, 35 27" fill="none" stroke="#E3A82B" strokeWidth="1" />
      </svg>
      <span className="leading-none">
        <span lang="gu" className={`block font-gu text-xl font-bold ${light ? "text-ivory" : "text-maroon"}`}>
          તીર્થ ટેલર
        </span>
        <span className={`mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.28em] ${light ? "text-gold-soft" : "text-teal"}`}>
          Teerth Tailor
        </span>
      </span>
    </span>
  );
}
