"use client";

import { useEffect, useId, useRef } from "react";

const NEEDLE_X = 150;
const BED_Y = 176;

/** A fixed sewing machine: needle runs non-stop, wheel spins, stitches flow out. */
export default function SewingMachine() {
  const uid = useId().replace(/:/g, "");
  const needleRef = useRef<SVGGElement>(null);
  const seamRef = useRef<SVGPathElement>(null);
  const wheelRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const tick = (t: number) => {
      needleRef.current?.setAttribute("transform", `translate(0 ${Math.abs(Math.sin(t / 55)) * 14})`);
      seamRef.current?.setAttribute("stroke-dashoffset", String((t / 1000) * 34));
      wheelRef.current?.setAttribute("transform", `rotate(${(t / 4) % 360} 268 56)`);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg viewBox="0 -10 300 220" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E2338" />
          <stop offset="1" stopColor="#5E1222" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`}>
          <stop offset="0" stopColor="#FFF4D6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFF4D6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* table shadow */}
      <ellipse cx="150" cy="200" rx="140" ry="6" fill="#7A1C2E" opacity="0.12" />

      {/* bed / table */}
      <rect x="6" y={BED_Y} width="288" height="14" rx="4" fill="#C9A46A" />
      <rect x="6" y={BED_Y} width="288" height="4" rx="2" fill="#E3C48C" />
      <rect x={NEEDLE_X - 16} y={BED_Y + 1} width="32" height="8" rx="2" fill="#B8BCC2" />
      <rect x="226" y={BED_Y - 8} width="58" height="10" rx="3" fill="#4E0F1C" />

      {/* stitches flowing out from under the needle */}
      <path ref={seamRef} d={`M${NEEDLE_X} ${BED_Y + 2} H14`} stroke="#7A1C2E" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" />

      {/* light under the needle */}
      <circle cx={NEEDLE_X} cy={BED_Y + 4} r="26" fill={`url(#glow-${uid})`} />

      {/* thread from spool down to the needle */}
      <path d={`M214 20 Q196 30 178 44 L${NEEDLE_X + 6} 60 L${NEEDLE_X + 2} 136`} fill="none" stroke="#E3A82B" strokeWidth="1.2" />

      {/* needle bar — never stops */}
      <g ref={needleRef}>
        <rect x={NEEDLE_X - 3} y="128" width="6" height="26" rx="2" fill="#7D838B" />
        <rect x={NEEDLE_X - 1.2} y="152" width="2.4" height="14" fill="#D9DCE0" />
        <path d={`M${NEEDLE_X - 1.2} 166 L${NEEDLE_X} 172 L${NEEDLE_X + 1.2} 166 Z`} fill="#D9DCE0" />
      </g>
      {/* presser foot */}
      <rect x={NEEDLE_X - 9} y="128" width="3" height="40" fill="#9AA0A6" />
      <rect x={NEEDLE_X - 14} y="165" width="16" height="5" rx="2" fill="#9AA0A6" />

      {/* head */}
      <path d={`M${NEEDLE_X - 26} 36 Q${NEEDLE_X - 26} 26 ${NEEDLE_X - 16} 26 H${NEEDLE_X + 24} V132 H${NEEDLE_X - 22} Q${NEEDLE_X - 26} 132 ${NEEDLE_X - 26} 126 Z`} fill={`url(#body-${uid})`} />
      {/* arm */}
      <rect x={NEEDLE_X - 10} y="26" width="140" height="36" rx="16" fill={`url(#body-${uid})`} />
      {/* pillar */}
      <path d="M236 50 H284 V168 Q284 172 280 172 H240 Q236 172 236 168 Z" fill={`url(#body-${uid})`} />
      {/* gold decals */}
      <path d={`M${NEEDLE_X + 4} 44 H226`} stroke="#E3A82B" strokeWidth="1.5" strokeDasharray="4 3" />
      <path d={`M${NEEDLE_X - 18} 50 V118`} stroke="#E3A82B" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="252" cy="110" r="10" fill="none" stroke="#E3A82B" strokeWidth="1.5" />
      <path d="M252 102 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill="#E3A82B" />
      <text x="190" y="57" textAnchor="middle" fontSize="9" fontFamily="Noto Serif Gujarati, serif" fontWeight="700" fill="#F6D68B">
        તીર્થ ટેલર
      </text>
      {/* hand wheel (spins) */}
      <g ref={wheelRef}>
        <circle cx="268" cy="56" r="16" fill="#E3A82B" stroke="#4E0F1C" strokeWidth="2" />
        <path d="M268 42 V70 M254 56 H282" stroke="#4E0F1C" strokeWidth="2" />
        <circle cx="268" cy="56" r="4" fill="#4E0F1C" />
      </g>
      {/* spool */}
      <rect x="208" y="10" width="12" height="17" rx="2" fill="#1F6F6B" />
      <rect x="206" y="8" width="16" height="3" rx="1.5" fill="#B98A5C" />
      <rect x="206" y="26" width="16" height="3" rx="1.5" fill="#B98A5C" />
    </svg>
  );
}
