import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bandhani-soft flex min-h-[90svh] flex-col items-center justify-center px-6 pt-24 text-center">
      <svg viewBox="0 0 240 120" className="h-32 w-64" aria-hidden>
        <path d="M10 60 C 40 20, 70 100, 100 60" fill="none" stroke="#E3A82B" strokeWidth="3" strokeDasharray="8 6" />
        <path d="M140 60 C 170 20, 200 100, 230 60" fill="none" stroke="#E3A82B" strokeWidth="3" strokeDasharray="8 6" />
        <path d="M100 60 q6 -8 10 -2 M140 60 q-6 8 -10 2" stroke="#7A1C2E" strokeWidth="2" fill="none" />
        <g transform="translate(108 36)" fill="none" stroke="#7A1C2E" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="6" cy="6" r="5" />
          <circle cx="6" cy="42" r="5" />
          <path d="M10 10 L30 38 M10 38 L30 10" />
        </g>
      </svg>
      <p className="font-display text-8xl font-bold text-maroon">404</p>
      <h1 lang="gu" className="mt-2 font-gu text-3xl font-bold text-maroon">અરે! આ પાનાનો ટાંકો ઊખડી ગયો.</h1>
      <p className="mt-1 font-display text-xl italic text-ink/60">Oops, this page came unstitched!</p>
      <Link href="/" className="mt-8 rounded-full bg-maroon px-8 py-4 font-medium text-ivory shadow-lg">
        <span lang="gu">હોમ પર પાછા જાઓ</span> · Back to home
      </Link>
    </section>
  );
}
