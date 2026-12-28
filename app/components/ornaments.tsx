// Hand-drawn SVG ornaments. Gradients and the emboss filter live once in
// <GoldDefs/> and are referenced by id from every other inline SVG.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function GoldDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a1c" />
          <stop offset=".16" stopColor="#e8c26a" />
          <stop offset=".32" stopColor="#fff0b8" />
          <stop offset=".5" stopColor="#d49f3e" />
          <stop offset=".68" stopColor="#a66f20" />
          <stop offset=".85" stopColor="#f2d27c" />
          <stop offset="1" stopColor="#87561a" />
        </linearGradient>
        <linearGradient id="g-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a6624" />
          <stop offset=".25" stopColor="#f4d68a" />
          <stop offset=".5" stopColor="#c89035" />
          <stop offset=".75" stopColor="#f7dc93" />
          <stop offset="1" stopColor="#93601f" />
        </linearGradient>
        <radialGradient id="g-coin" cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".35" stopColor="#efc562" />
          <stop offset=".7" stopColor="#c18a2c" />
          <stop offset="1" stopColor="#8d5a17" />
        </radialGradient>
        <linearGradient id="g-roll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8784a" />
          <stop offset=".18" stopColor="#e9cfa4" />
          <stop offset=".42" stopColor="#fff4de" />
          <stop offset=".62" stopColor="#f0d6ad" />
          <stop offset=".86" stopColor="#c2946a" />
          <stop offset="1" stopColor="#8f6440" />
        </linearGradient>
        <linearGradient id="g-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b79c" />
          <stop offset=".3" stopColor="#fffaf0" />
          <stop offset=".55" stopColor="#efe3cf" />
          <stop offset="1" stopColor="#a8957a" />
        </linearGradient>
        <radialGradient id="g-flame" cx=".5" cy=".72" r=".6">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset=".35" stopColor="#ffd76a" />
          <stop offset=".75" stopColor="#ff8a1f" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </radialGradient>
        <filter id="f-emboss" x="-15%" y="-15%" width="130%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b" />
          <feSpecularLighting in="b" surfaceScale="2.6" specularConstant=".85" specularExponent="16" lightingColor="#fff7dc" result="s">
            <feDistantLight azimuth="225" elevation="42" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="si" />
          <feComposite in="SourceGraphic" in2="si" operator="arithmetic" k2="1" k3=".75" result="lit" />
          <feDropShadow in="lit" dx="0" dy="1.6" stdDeviation="1.4" floodColor="#3a0b10" floodOpacity=".45" />
        </filter>
      </defs>
    </svg>
  );
}

/** Horizontal scroll roller: parchment barrel with ivory end caps and gold knobs. */
export function Roller(props: P) {
  return (
    <svg viewBox="0 0 400 34" preserveAspectRatio="none" {...props}>
      <rect x="22" y="5" width="356" height="24" rx="5" fill="url(#g-roll)" />
      <path d="M22 9h356M22 25h356" stroke="#8a6038" strokeOpacity=".18" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : undefined}>
          <rect x="9" y="1.5" width="16" height="31" rx="4" fill="url(#g-cap)" stroke="#9c8462" strokeWidth=".6" />
          <path d="M13 3v28M21 3v28" stroke="#b08a4e" strokeWidth="1.4" />
          <ellipse cx="6" cy="17" rx="5.2" ry="7" fill="url(#g-gold)" />
          <circle cx="2.4" cy="17" r="2.2" fill="url(#g-gold)" />
        </g>
      ))}
    </svg>
  );
}

/** Cover scroll: thick rolled invitation tied with red threads. */
export function ScrollBody(props: P) {
  return (
    <svg viewBox="0 0 400 64" {...props}>
      <rect x="24" y="8" width="352" height="48" rx="12" fill="url(#g-roll)" />
      <path d="M30 16h340M30 48h340" stroke="#8a6038" strokeOpacity=".16" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : undefined}>
          <ellipse cx="26" cy="32" rx="9" ry="26" fill="url(#g-cap)" stroke="#9a8261" strokeWidth=".7" />
          <ellipse cx="26" cy="32" rx="5.5" ry="16" fill="none" stroke="#b5864a" strokeWidth="2.2" />
          <ellipse cx="26" cy="32" rx="2.4" ry="7" fill="#c69a5c" />
          <ellipse cx="12" cy="32" rx="7.5" ry="10" fill="url(#g-gold)" />
          <circle cx="5.5" cy="32" r="3.4" fill="url(#g-gold)" />
        </g>
      ))}
    </svg>
  );
}

/** Twisted red-and-ivory thread band wrapped around the scroll. */
export function Thread(props: P) {
  return (
    <svg viewBox="0 0 10 64" preserveAspectRatio="none" {...props}>
      <rect x="1.5" y="6" width="7" height="52" rx="2" fill="#b3182a" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M1.5 ${8 + i * 6} L8.5 ${12 + i * 6}`} stroke="#fff1dc" strokeWidth="1.6" />
      ))}
    </svg>
  );
}

export function Tassel(props: P) {
  return (
    <svg viewBox="0 0 16 70" {...props}>
      <path d="M8 0v30" stroke="#b3182a" strokeWidth="1.6" />
      <circle cx="8" cy="31" r="3.2" fill="url(#g-gold)" />
      <path d="M4.6 34h6.8l1.8 6H2.8z" fill="url(#g-gold)" />
      <path d="M3 40h10l2.6 26c-4 2.6-11.2 2.6-15.2 0z" fill="#e0452c" />
      <path d="M5 42l-1 23M8 42v24M11 42l1 23" stroke="#a51d22" strokeWidth=".9" />
      <path d="M3 44h10" stroke="#f6c55c" strokeWidth="1.4" />
    </svg>
  );
}

/** Gold seal: a round coin with a beaded rim and the couple's initials. */
export function Seal({ initials, ...props }: P & { initials: string }) {
  const beads = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    return [+(50 + 41.5 * Math.cos(a)).toFixed(2), +(50 + 41.5 * Math.sin(a)).toFixed(2)];
  });
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <g filter="url(#f-emboss)">
        <circle cx="50" cy="50" r="47" fill="url(#g-coin)" stroke="#94601c" strokeWidth="1" />
        {beads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.7" fill="#f7dc8f" stroke="#9a6421" strokeWidth=".4" />
        ))}
        <circle cx="50" cy="50" r="36.5" fill="url(#g-coin)" stroke="#a8721f" strokeWidth="1.3" />
      </g>
      <circle cx="50" cy="50" r="33" fill="none" stroke="#8d5a17" strokeOpacity=".6" strokeWidth=".7" />
      <path d="M50 22c3 4 3 7 0 9-3-2-3-5 0-9zM50 78c3-4 3-7 0-9-3 2-3 5 0 9z" fill="#9a6421" fillOpacity=".7" />
      <text x="50" y="57.5" textAnchor="middle" fill="#6e4110" fontFamily="var(--f-display)" fontSize="21" letterSpacing=".5" style={{ textShadow: "0 1px 0 #ffe9a8" }}>
        {initials}
      </text>
    </svg>
  );
}

/** Fine radiating sunburst used above headings. */
export function Sunburst({ rays = 23, ...props }: P & { rays?: number }) {
  return (
    <svg viewBox="0 0 120 44" fill="none" stroke="currentColor" {...props}>
      {Array.from({ length: rays }, (_, i) => {
        const a = Math.PI + (Math.PI * (i + 1)) / (rays + 1);
        const long = i % 2 === 0;
        const r0 = 9;
        const r1 = long ? 40 : 28;
        return (
          <line
            key={i}
            x1={+(60 + r0 * Math.cos(a)).toFixed(2)}
            y1={+(42 + r0 * Math.sin(a)).toFixed(2)}
            x2={+(60 + r1 * Math.cos(a)).toFixed(2)}
            y2={+(42 + r1 * Math.sin(a)).toFixed(2)}
            strokeWidth={long ? 0.7 : 0.5}
            strokeLinecap="round"
          />
        );
      })}
      <path d="M50 42a10 10 0 0 1 20 0" strokeWidth=".8" />
      <path d="M8 42h104" strokeWidth=".6" />
      <circle cx="60" cy="42" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Small eight-point star used as a quiet separator. */
export function Star(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0l2.2 7.8L22 6l-5.8 5.6L24 12l-7.8 2.2L18 22l-5.6-5.8L12 24l-2.2-7.8L2 18l5.8-5.6L0 12l7.8-2.2L6 2l5.6 5.8z" />
    </svg>
  );
}

export function Divider(props: P) {
  return (
    <svg viewBox="0 0 160 14" fill="none" stroke="currentColor" {...props}>
      <path d="M0 7h62M98 7h62" strokeWidth=".7" />
      <path d="M68 7h24" strokeWidth=".7" />
      <path d="M80 1l6 6-6 6-6-6z" fill="currentColor" />
      <circle cx="65" cy="7" r="1.3" fill="currentColor" />
      <circle cx="95" cy="7" r="1.3" fill="currentColor" />
    </svg>
  );
}

/** Line-art Ganesha emblem. */
export function GaneshaMark(props: P) {
  return (
    <svg viewBox="0 0 100 110" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M50 4v5" />
      <circle cx="50" cy="11" r="1.6" fill="currentColor" stroke="none" />
      <path d="M41 30l4-14h10l4 14" />
      <path d="M44 22h12M38 31.5c8-2.6 16-2.6 24 0" />
      <path d="M38 34c-1 12 3 20 12 23 9-3 13-11 12-23" />
      <path d="M38 37c-12-8-25 1-22 15 2 10 13 14 22 7" />
      <path d="M62 37c12-8 25 1 22 15-2 10-13 14-22 7" />
      <path d="M31 47c-1 4 1 7 4 8M69 47c1 4-1 7-4 8" strokeWidth="1.6" />
      <path d="M50 36v7" strokeWidth="2" />
      <circle cx="50" cy="46" r="1.4" fill="currentColor" stroke="none" />
      <path d="M43.5 44.5q1.8 1.6 3.4 0M53.1 44.5q1.8 1.6 3.4 0" strokeWidth="1.6" />
      <path d="M50 57c-1 10-8 15-6 25 2 10 15 12 19 4 3-6-1-11-6-9-3 1.2-3 5 0 5.5" />
      <path d="M56.5 58.5l5.5 6.5" strokeWidth="2" />
      <path d="M34 92c5 8 27 8 32 0" strokeWidth="1.6" />
      <path d="M42 99c3 3 13 3 16 0" strokeWidth="1.4" />
    </svg>
  );
}

/** Builds a Mughal multifoil (cusped) arch path. */
export function cuspedArchPath(w: number, h: number, inset: number, lobes = 4) {
  const x0 = inset;
  const x1 = w - inset;
  const cx = w / 2;
  const base = h;
  const top = inset;
  const springY = top + (h - top) * 0.32;
  const a = cx - x0;
  const b = springY - top;
  const pts: [number, number][] = [];
  for (let i = 0; i <= lobes; i++) {
    const t = (i / lobes) * (Math.PI / 2);
    pts.push([cx - a * Math.cos(t), springY - b * Math.sin(t)]);
  }
  const apex: [number, number] = [cx, top - b * 0.12];
  pts[pts.length - 1] = apex;
  const right = pts.slice(0, -1).reverse().map(([x, y]) => [w - x, y] as [number, number]);
  const all = [...pts, ...right];
  let d = `M${x0} ${base} L${x0} ${springY}`;
  for (let i = 1; i < all.length; i++) {
    const [px, py] = all[i - 1];
    const [x, y] = all[i];
    const r = Math.hypot(x - px, y - py) * 0.62;
    d += ` A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  d += ` L${x1} ${base}`;
  return d;
}

/** Double-line gold cusped arch outline (top section only; sides via CSS). */
export function ArchTop({ lobes = 4, ...props }: P & { lobes?: number }) {
  const d = cuspedArchPath(300, 150, 3, lobes);
  return (
    <svg viewBox="0 0 300 150" fill="none" preserveAspectRatio="xMidYMax meet" {...props}>
      <path d={d + " Z"} style={{ fill: "var(--arch-fill, none)" }} />
      <path d={d} stroke="#d6a654" strokeWidth="5" />
      <path d={d} stroke="var(--arch-fill, #fff6ea)" strokeWidth="2" />
    </svg>
  );
}

/** Ornate gold temple crest that crowns each ceremony panel. */
export function Crown(props: P) {
  const scallops = Array.from({ length: 10 }, (_, i) => 31 + i * 26.4);
  const skirt =
    "M18 100 " + scallops.map((x) => `L${(x - 13).toFixed(1)} 100 A13 13 0 0 1 ${(x + 13).toFixed(1)} 100`).join(" ") + " L282 100 L282 108 L18 108Z";
  const dome = (cx: number, w: number, h: number, base: number) =>
    `M${cx - w} ${base}C${cx - w} ${base - h * 0.45} ${cx - w * 0.35} ${base - h * 0.7} ${cx} ${base - h}C${cx + w * 0.35} ${base - h * 0.7} ${cx + w} ${base - h * 0.45} ${cx + w} ${base}Z`;
  const volute = "M22 100C8 92 8 72 24 68C34 66 40 74 36 80C33 84 27 82 28 78C24 84 30 94 44 96Z";
  return (
    <svg viewBox="0 0 300 116" {...props}>
      <g filter="url(#f-emboss)" fill="url(#g-gold)">
        <path d={skirt} />
        <path d={volute} />
        <path d={volute} transform="translate(300 0) scale(-1 1)" />
        <path d={dome(150, 40, 78, 96)} />
        <path d={dome(84, 21, 44, 96)} />
        <path d={dome(216, 21, 44, 96)} />
        <path d={dome(150, 26, 30, 100)} />
        <path d="M150 0c5 6 5 11 0 15-5-4-5-9 0-15z" />
        <circle cx="150" cy="18" r="4.5" />
        <circle cx="84" cy="49" r="3.2" />
        <circle cx="216" cy="49" r="3.2" />
        <rect x="58" y="92" width="184" height="8" rx="2" />
      </g>
      <g fill="none" stroke="#6e3f0e" strokeOpacity=".5" strokeWidth="1">
        <path d="M150 26C140 44 132 62 128 90M150 26C160 44 168 62 172 90M150 26V90" />
        <path d="M84 56C79 66 76 78 75 92M84 56C89 66 92 78 93 92M216 56C211 66 208 78 207 92M216 56C221 66 224 78 225 92" />
        <path d="M22 104H278" strokeDasharray="1.5 3" />
        <path d="M128 92C135 84 143 80 150 80C157 80 165 84 172 92" />
      </g>
      <circle cx="150" cy="62" r="6.5" fill="#a3162a" stroke="#f3d27f" strokeWidth="1.5" />
      <circle cx="148" cy="60" r="1.8" fill="#ffd6d6" fillOpacity=".85" />
      {[84, 216].map((x) => (
        <circle key={x} cx={x} cy="76" r="3.6" fill="#a3162a" stroke="#f3d27f" strokeWidth="1" />
      ))}
      {[40, 70, 100, 200, 230, 260].map((x) => (
        <circle key={x} cx={x} cy="104" r="2" fill="#a3162a" />
      ))}
    </svg>
  );
}

export function Diya(props: P) {
  return (
    <svg viewBox="0 0 60 70" {...props}>
      <g className="diya-flame">
        <path d="M30 6c7 11 10 19 6 27-2 4-10 4-12 0-4-8-1-16 6-27z" fill="url(#g-flame)" />
        <path d="M30 22c2.4 4 3 7 1.6 10-.8 1.6-2.4 1.6-3.2 0-1.4-3-.8-6 1.6-10z" fill="#fffdf2" />
      </g>
      <path d="M4 40c6 18 46 18 52 0-8 5-44 5-52 0z" fill="#b45a26" />
      <path d="M4 40c8 5 44 5 52 0-6-3-46-3-52 0z" fill="#e07a33" />
      <path d="M12 52c10 6 26 6 36 0" stroke="#f2c162" strokeWidth="1.4" fill="none" />
      <path d="M22 60h16l-2 6H24z" fill="#9a4a1e" />
    </svg>
  );
}

export const Icon = {
  calendar: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...p}>
      <rect x="4" y="5.5" width="16" height="14" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      <circle cx="12" cy="14.5" r="1.4" />
    </svg>
  ),
  pin: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...p}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  moon: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...p}>
      <path d="M15.5 4.5a7.5 7.5 0 1 0 4 12.2A8.5 8.5 0 0 1 15.5 4.5z" />
      <path d="M18 4l.6 1.6 1.6.6-1.6.6L18 8.4l-.6-1.6-1.6-.6 1.6-.6z" />
    </svg>
  ),
  menu: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
      <path d="M5 7.5h14M5 12h14M5 16.5h14" />
    </svg>
  ),
  close: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  speaker: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity=".25" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
    </svg>
  ),
  muted: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity=".25" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </svg>
  ),
  arrow: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  joy: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" {...p}>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" fillOpacity=".18" />
    </svg>
  ),
  maybe: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" {...p}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.2" />
    </svg>
  ),
  decline: (p: P) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" {...p}>
      <path d="M7 14.5c0 3 2.2 5.5 5 5.5s5-2.5 5-5.5c0-4-5-10.5-5-10.5S7 10.5 7 14.5z" fill="currentColor" fillOpacity=".15" />
    </svg>
  ),
};
