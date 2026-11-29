import { useId, type ReactNode } from "react";
import type { ArtKind } from "@/content/site";

export const palettes = [
  { main: "#7A1C2E", deep: "#4E0F1C", accent: "#E3A82B", dot: "#F7E3B5", bg: "#F8E7D6" }, // kumkum
  { main: "#1F6F6B", deep: "#114542", accent: "#E3A82B", dot: "#E4F2EE", bg: "#E2EFEA" }, // peacock
  { main: "#C2405A", deep: "#8A2238", accent: "#F6D68B", dot: "#FFE9E4", bg: "#FBE4E1" }, // rani pink
  { main: "#E3A82B", deep: "#B07A12", accent: "#7A1C2E", dot: "#FFF4D6", bg: "#FCF0D2" }, // haldi
  { main: "#4B2A6B", deep: "#2E1745", accent: "#E3A82B", dot: "#EADCF5", bg: "#ECE3F3" }, // royal purple
  { main: "#D9573B", deep: "#9E3520", accent: "#1F6F6B", dot: "#FFE3D6", bg: "#FCE4DA" }, // kesari
];


/** Garment outlines (shared by the art and the sewing animation). */
export const GEOM: Record<string, { d: string; s: number; cy: number }> = {
  blouse: { d: "M74 46 Q100 94 126 46 L146 52 L160 80 L142 88 L134 76 L132 112 Q100 126 68 112 L66 76 L58 88 L40 80 L54 52 Z", s: 1.55, cy: 68 },
  choliTop: { d: "M80 44 Q100 72 120 44 L136 48 L150 76 L134 82 L127 70 L125 102 Q100 109 75 102 L73 70 L66 82 L50 76 L64 48 Z", s: 1, cy: 130 },
  choliSkirt: { d: "M76 106 L124 106 L182 240 Q162 252 141 243 Q121 254 100 245 Q79 254 59 243 Q38 252 18 240 Z", s: 1, cy: 130 },
  kurti: { d: "M78 44 Q100 68 122 44 L142 50 L162 126 L146 130 L132 86 L136 238 L64 238 L68 86 L54 130 L38 126 L58 50 Z", s: 1, cy: 130 },
  punjabi: { d: "M78 44 Q100 68 122 44 L142 50 L160 124 L145 128 L132 86 L134 196 L66 196 L68 86 L55 128 L40 124 L58 50 Z", s: 1, cy: 130 },
  anarkali: { d: "M82 44 Q100 70 118 44 L134 48 L152 142 L139 145 L124 74 L121 100 L178 246 Q100 262 22 246 L79 100 L76 74 L61 145 L48 142 L66 48 Z", s: 1, cy: 130 },
  gown: { d: "M76 54 Q88 44 100 58 Q112 44 124 54 L121 106 Q150 176 182 248 Q100 262 18 248 Q50 176 79 106 Z", s: 1, cy: 130 },
  frock: { d: "M84 44 Q100 60 116 44 L128 48 L140 68 L127 74 L120 64 L118 92 L152 162 Q100 174 48 162 L82 92 L80 64 L73 74 L60 68 L72 48 Z", s: 1.42, cy: 92 },
};


type Props = { kind: ArtKind; palette?: number; className?: string; title?: string; x?: number; y?: number; width?: number; height?: number; noHanger?: boolean };

// Each garment: [outline paths], scale + vertical centre so it fills the frame.
export default function DressArt({ kind, palette = 0, className, title, x, y, width, height, noHanger = false }: Props) {
  const p = palettes[palette % palettes.length];
  const uid = useId().replace(/:/g, "");
  const dots = `dots-${uid}`;
  const clip = `clip-${uid}`;
  const silk = `silk-${uid}`;

  const hanger = noHanger ? null : (
    <g fill="none" stroke="#8B6B4A" strokeWidth="3" strokeLinecap="round">
      <path d="M100 30 V24 q0 -4 5 -7 q5 -4 1 -9 q-4 -4 -9 0" />
      <path d="M58 46 L100 30 L142 46" strokeWidth="4" />
    </g>
  );

  const defs = (extra?: ReactNode) => (
    <defs>
      <pattern id={dots} width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.4" fill="#FFF6E0" opacity="0.9" />
        <circle cx="15" cy="3" r="1.2" fill="#F6C343" opacity="0.9" />
        <circle cx="9" cy="9" r="1.2" fill="#F48FB1" opacity="0.9" />
        <circle cx="21" cy="9" r="1.1" fill="#6FD3B0" opacity="0.85" />
        <circle cx="3" cy="15" r="1.2" fill="#F6C343" opacity="0.9" />
        <circle cx="15" cy="15" r="1.4" fill="#FFF6E0" opacity="0.9" />
        <circle cx="9" cy="21" r="1.1" fill="#8DB8F0" opacity="0.85" />
        <circle cx="21" cy="21" r="1.2" fill="#F48FB1" opacity="0.9" />
      </pattern>
      <linearGradient id={silk} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={p.main} />
        <stop offset="0.55" stopColor={p.main} />
        <stop offset="1" stopColor={p.deep} />
      </linearGradient>
      {extra}
    </defs>
  );

  const fillBody = { fill: `url(#${silk})`, stroke: p.deep, strokeWidth: 1.5, strokeLinejoin: "round" as const };
  const band = { fill: "none", stroke: p.accent, strokeWidth: 5, strokeLinecap: "round" as const };
  const stitch = { fill: "none", stroke: p.dot, strokeWidth: 1.2, strokeDasharray: "3 3", opacity: 0.9 };

  let body: ReactNode;
  let s = 1;
  let cy = 130;

  switch (kind) {
    case "blouse": {
      const d = GEOM.blouse.d;
      s = GEOM.blouse.s; cy = GEOM.blouse.cy;
      body = (
        <>
          {defs(<clipPath id={clip}><path d={d} /></clipPath>)}
          {hanger}
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <g clipPath={`url(#${clip})`}>
            {/* bust shaping + darts */}
            <path d="M68 96 Q84 106 100 99 Q116 106 132 96" {...stitch} />
            <path d="M84 104 L86 120 M116 104 L114 120" {...stitch} />
          </g>
          <path d="M74 46 Q100 94 126 46" {...band} />
          <path d="M68 112 Q100 126 132 112" {...band} strokeWidth="6" />
          <path d="M160 80 L142 88 M40 80 L58 88" {...band} />
          {/* latkan tassels at the neck */}
          <path d="M100 70 v-1" stroke="none" />
          <circle cx="100" cy="74" r="3" fill={p.accent} />
        </>
      );
      break;
    }
    case "choli":
    case "lehenga": {
      const top = GEOM.choliTop.d;
      const skirt = GEOM.choliSkirt.d;
      const bridal = kind === "lehenga";
      body = (
        <>
          {defs(<clipPath id={clip}><path d={skirt} /></clipPath>)}
          {bridal && (
            <g opacity="0.85">
              <path d="M60 45 Q34 140 26 252 L52 252 Q58 150 76 58 Z" fill={p.accent} opacity="0.55" />
              <path d="M140 45 Q166 140 174 252 L148 252 Q142 150 124 58 Z" fill={p.accent} opacity="0.55" />
              <path d="M30 248 L50 248 M150 248 L170 248" stroke={p.deep} strokeWidth="3" />
            </g>
          )}
          {hanger}
          <path d={skirt} {...fillBody} />
          <path d={skirt} fill={`url(#${dots})`} />
          <g clipPath={`url(#${clip})`}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <path key={i} d={`M${80 + i * 5} 106 L${22 + i * 19.5} 250`} stroke={p.deep} strokeWidth="0.8" opacity="0.35" />
            ))}
            <path d="M0 232 Q50 222 100 236 Q150 222 200 232" fill="none" stroke={p.accent} strokeWidth={bridal ? 14 : 9} />
            {bridal && <path d="M0 196 Q50 188 100 200 Q150 188 200 196" fill="none" stroke={p.accent} strokeWidth="5" />}
            <path d="M0 232 Q50 222 100 236 Q150 222 200 232" {...stitch} />
          </g>
          {[30, 50, 70, 90, 110, 130, 150, 170].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 228 : 231} r="2.6" fill="#fff" opacity="0.9" stroke={p.deep} strokeWidth="0.6" />
          ))}
          <path d={top} {...fillBody} fill={p.deep} />
          <path d={top} fill={`url(#${dots})`} />
          <path d="M80 44 Q100 72 120 44" {...band} strokeWidth="4" />
          <path d="M75 102 Q100 109 125 102" {...band} strokeWidth="4" />
          <path d="M76 106 L124 106" stroke={p.accent} strokeWidth="5" />
          <path d="M96 108 q-4 18 -8 30 M104 108 q4 18 8 30" stroke={p.accent} strokeWidth="1.5" fill="none" />
          <circle cx="88" cy="140" r="3" fill={p.accent} />
          <circle cx="112" cy="140" r="3" fill={p.accent} />
        </>
      );
      break;
    }
    case "kurti": {
      const d = GEOM.kurti.d;
      body = (
        <>
          {defs()}
          {hanger}
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <path d="M136 238 L133 200 M64 238 L67 200" stroke={p.bg} strokeWidth="2.5" />
          <path d="M78 44 Q100 68 122 44" {...band} />
          <path d="M100 56 V108" stroke={p.accent} strokeWidth="2" />
          {[66, 80, 94].map((y) => <circle key={y} cx="100" cy={y} r="2.4" fill={p.accent} />)}
          <path d="M65 232 L135 232" {...band} strokeWidth="11" strokeLinecap="butt" />
          <path d="M65 232 L135 232" {...stitch} />
          <path d="M162 126 L146 130 M38 126 L54 130" {...band} />
        </>
      );
      break;
    }
    case "punjabi": {
      const d = GEOM.punjabi.d;
      body = (
        <>
          {defs()}
          <path d="M72 190 L98 190 L94 252 L78 252 Z M102 190 L128 190 L122 252 L106 252 Z" fill={p.deep} />
          <path d="M78 248 L94 248 M106 248 L122 248" stroke={p.accent} strokeWidth="4" />
          {hanger}
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <path d="M78 44 Q100 68 122 44" {...band} />
          <path d="M68 188 L132 188" {...band} strokeWidth="6" />
          <path d="M60 50 Q82 64 74 118 Q150 146 152 252 L172 252 Q170 132 88 98 Q94 62 80 46 Z" fill={p.accent} opacity="0.8" />
          <path d="M60 50 Q82 64 74 118 Q150 146 152 252" fill="none" stroke={p.deep} strokeWidth="1" strokeDasharray="3 3" />
        </>
      );
      break;
    }
    case "anarkali": {
      const d = GEOM.anarkali.d;
      body = (
        <>
          {defs(<clipPath id={clip}><path d={d} /></clipPath>)}
          {hanger}
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <g clipPath={`url(#${clip})`}>
            {Array.from({ length: 13 }).map((_, i) => (
              <path key={i} d={`M${82 + i * 3} 102 L${24 + i * 12.7} 256`} stroke={i % 2 ? p.accent : p.deep} strokeWidth={i % 2 ? 1.6 : 0.8} opacity="0.55" />
            ))}
            <path d="M0 240 Q100 262 200 240" fill="none" stroke={p.accent} strokeWidth="12" />
            <path d="M0 240 Q100 262 200 240" {...stitch} />
          </g>
          <path d="M82 44 Q100 70 118 44" {...band} />
          <path d="M79 100 L121 100" stroke={p.accent} strokeWidth="6" />
          <path d="M152 142 L139 145 M48 142 L61 145" {...band} />
        </>
      );
      break;
    }
    case "gown": {
      const d = GEOM.gown.d;
      body = (
        <>
          {defs(<clipPath id={clip}><path d={d} /></clipPath>)}
          {hanger}
          <path d="M80 52 L70 42 M120 52 L130 42" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <g clipPath={`url(#${clip})`}>
            <path d="M40 200 Q100 186 160 200 L200 260 L0 260 Z" fill={p.deep} opacity="0.35" />
            <path d="M60 150 Q100 140 140 150" fill="none" stroke={p.dot} strokeWidth="1" strokeDasharray="2 4" />
            <path d="M100 110 Q96 180 80 260 M100 110 Q104 180 124 260" stroke={p.deep} strokeWidth="0.8" fill="none" opacity="0.5" />
          </g>
          <path d="M76 54 Q88 44 100 58 Q112 44 124 54" {...band} strokeWidth="4" />
          <path d="M79 106 Q100 112 121 106" stroke={p.accent} strokeWidth="5" fill="none" />
          <path d="M100 106 l-9 -6 v12 z M100 106 l9 -6 v12 z" fill={p.accent} />
        </>
      );
      break;
    }
    case "frock": {
      const d = GEOM.frock.d;
      s = 1.42; cy = 92;
      body = (
        <>
          {defs(<clipPath id={clip}><path d={d} /></clipPath>)}
          {hanger}
          <path d={d} {...fillBody} />
          <path d={d} fill={`url(#${dots})`} />
          <g clipPath={`url(#${clip})`}>
            <path d="M0 158 Q100 176 200 158" fill="none" stroke="#fff" strokeWidth="9" opacity="0.85" />
          </g>
          {[54, 66, 78, 90, 102, 114, 126, 138].map((x) => (
            <circle key={x} cx={x + 4} cy={x < 100 ? 166 - (x - 54) * 0.1 : 166 - (146 - x) * 0.1} r="5" fill="#fff" opacity="0.9" stroke={p.dot} />
          ))}
          <path d="M84 44 Q100 60 116 44" {...band} strokeWidth="4" />
          <path d="M82 92 L118 92" stroke={p.accent} strokeWidth="5" />
          <path d="M100 92 l-14 -8 v16 z M100 92 l14 -8 v16 z" fill={p.accent} stroke={p.deep} strokeWidth="0.8" />
          <circle cx="100" cy="92" r="3.5" fill={p.deep} />
        </>
      );
      break;
    }
    case "alteration": {
      body = (
        <>
          {defs()}
          {/* thread spool */}
          <rect x="28" y="96" width="64" height="12" rx="3" fill="#B98A5C" />
          <rect x="34" y="108" width="52" height="74" fill={`url(#${silk})`} />
          <rect x="34" y="108" width="52" height="74" fill={`url(#${dots})`} opacity="0.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M34 ${112 + i * 6} L86 ${114 + i * 6}`} stroke={p.deep} strokeWidth="0.8" opacity="0.4" />
          ))}
          <rect x="28" y="182" width="64" height="12" rx="3" fill="#B98A5C" />
          <path d="M86 130 Q120 140 112 170 T150 200" fill="none" stroke={p.main} strokeWidth="2" />
          {/* needle */}
          <g transform="rotate(35 150 200)">
            <rect x="148" y="160" width="4" height="70" rx="2" fill="#A7A9AC" />
            <ellipse cx="150" cy="166" rx="1" ry="4" fill={p.bg} />
          </g>
          {/* scissors */}
          <g transform="translate(140 80) rotate(-30)" fill="none" stroke={p.deep} strokeWidth="4">
            <circle cx="-14" cy="32" r="11" />
            <circle cx="14" cy="32" r="11" />
            <path d="M-6 22 L8 -48 M6 22 L-8 -48" stroke="#9AA0A6" strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="6" r="2.5" fill={p.accent} stroke="none" />
          </g>
          {/* measuring tape */}
          <path d="M10 236 Q100 196 190 226" fill="none" stroke={p.accent} strokeWidth="20" strokeLinecap="round" />
          <path d="M10 236 Q100 196 190 226" fill="none" stroke={p.deep} strokeWidth="9" strokeDasharray="1.2 6" transform="translate(0 -4)" />
        </>
      );
      break;
    }
  }

  return (
    <svg viewBox="0 0 200 260" x={x} y={y} width={width} height={height} className={className} role="img" aria-label={title ?? kind}>
      <g transform={`translate(100 130) scale(${s}) translate(-100 ${-cy})`}>{body}</g>
    </svg>
  );
}
