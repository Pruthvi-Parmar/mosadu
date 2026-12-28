// Hand-drawn SVG artwork for the Mameru reel. Geometry is seeded and rounded
// so the server and the browser render identical markup.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const r1 = (n: number) => Math.round(n * 10) / 10;
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* ───────── Hanging greenery (top of the cream scenes) ───────── */
function Leaf({ x, y, a, s, c }: { x: number; y: number; a: number; s: number; c: string }) {
  return (
    <path
      d="M0 0C4-5 12-6 18 0C12 6 4 5 0 0Z"
      transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(a)}) scale(${r1(s * 10) / 10})`}
      fill={c}
      opacity=".92"
    />
  );
}

function Strand({ x, len, seed, delay }: { x: number; len: number; seed: number; delay: number }) {
  const rand = seeded(seed);
  const leaves = Array.from({ length: Math.floor(len / 11) }, (_, i) => {
    const y = 6 + i * 11;
    const side = i % 2 ? 1 : -1;
    return <Leaf key={i} x={x} y={y} a={side > 0 ? 50 + rand() * 30 : 130 + rand() * 30} s={0.5 + rand() * 0.25} c={i % 3 ? "#8ea474" : "#a7b98c"} />;
  });
  return (
    <g className="strand" style={{ animationDelay: `${delay}s`, transformOrigin: `${x}px 0px` }}>
      <path d={`M${x} 0V${len}`} stroke="#8a7a55" strokeWidth=".7" />
      {leaves}
      <circle cx={x} cy={len + 3} r="2.6" fill="#c9a96b" />
    </g>
  );
}

export function Vines({ variant = "garden", ...props }: P & { variant?: "garden" | "prayer" }) {
  const rand = seeded(variant === "garden" ? 7 : 11);
  // A branch drooping from the top-right corner, and a smaller one top-left.
  const branchLeaves = (x0: number, y0: number, x1: number, y1: number, cx: number, cy: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      return (
        <Leaf key={`${x0}-${i}`} x={x} y={y} a={rand() * 360} s={0.9 + rand() * 0.7} c={["#7f9a68", "#9fb383", "#6f8a5a", "#b6c59a"][i % 4]} />
      );
    });
  return (
    <svg viewBox="0 0 390 230" preserveAspectRatio="xMidYMin slice" aria-hidden="true" {...props}>
      <g fill="none">
        <path d="M392 6C330 20 300 40 262 30" stroke="#8a7350" strokeWidth="3" strokeLinecap="round" />
        <path d="M392 40C350 60 330 90 318 120" stroke="#8a7350" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-2 4C40 14 62 30 86 22" stroke="#8a7350" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {branchLeaves(392, 6, 262, 30, 330, 22, 22)}
      {branchLeaves(392, 40, 318, 120, 346, 70, 16)}
      {branchLeaves(-2, 4, 86, 22, 40, 12, 14)}
      {variant === "garden" &&
        [272, 288, 304, 322, 340, 356, 372, 20, 36, 52, 70].map((x, i) => (
          <Strand key={x} x={x} len={40 + ((i * 37) % 70)} seed={100 + i} delay={-i * 0.7} />
        ))}
      {variant === "prayer" &&
        [300, 330, 360, 24, 50].map((x, i) => <Strand key={x} x={x} len={30 + ((i * 29) % 40)} seed={200 + i} delay={-i * 0.9} />)}
    </svg>
  );
}

/* ───────── Ganesha mandala + mantra ring ───────── */
export function Mandala(props: P) {
  const petals = (n: number, r0: number, r1x: number, w: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360;
      return <path key={i} d={`M0 ${-r0}C${w} ${-(r0 + r1x) / 2} ${w / 2} ${-r1x} 0 ${-r1x}C${-w / 2} ${-r1x} ${-w} ${-(r0 + r1x) / 2} 0 ${-r0}Z`} transform={`rotate(${r1(a)})`} />;
    });
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" {...props}>
      <g fill="#c7202e" stroke="#f3b632" strokeWidth="1.6">{petals(16, 52, 96, 15)}</g>
      <g fill="#f3a81d" stroke="#c7202e" strokeWidth="1" transform="rotate(11.25)">{petals(16, 50, 82, 11)}</g>
      <g fill="#ffd45e" stroke="#e0761c" strokeWidth=".8">{petals(24, 48, 64, 6)}</g>
      <circle r="50" fill="#f6c84c" stroke="#b5741c" strokeWidth="2" />
      <circle r="46" fill="none" stroke="#fff3c4" strokeWidth="1" strokeDasharray="2 3" />
    </svg>
  );
}

export function MantraRing({ text, ...props }: P & { text: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...props}>
      <defs>
        <path id="mantra-path" d="M100 100m-86 0a86 86 0 1 1 172 0a86 86 0 1 1-172 0" />
      </defs>
      <text fontSize="9.5" fill="#8c2a2a" fontFamily="var(--f-deva)" letterSpacing=".4">
        <textPath href="#mantra-path">{text.repeat(6)}</textPath>
      </text>
    </svg>
  );
}

/* ───────── Floral wreath (scene 2) ───────── */
function Peony({ x, y, s }: { x: number; y: number; s: number }) {
  const ring = (n: number, r: number, w: number, fill: string, rot = 0) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse key={i} cx="0" cy={-r} rx={w} ry={r * 0.9} fill={fill} transform={`rotate(${r1((i / n) * 360 + rot)})`} />
    ));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g opacity=".95">{ring(10, 15, 9, "#e7b3a6")}</g>
      <g>{ring(9, 11, 7.5, "#d9958a", 18)}</g>
      <g>{ring(7, 7, 6, "#c97a72", 8)}</g>
      <circle r="4.5" fill="#a85a55" />
      <circle r="2" fill="#f1c56b" />
    </g>
  );
}

export function Wreath(props: P) {
  const rand = seeded(42);
  const leafAt = (deg: number, i: number) => {
    const a = (deg * Math.PI) / 180;
    const R = 118 + (i % 2 ? 6 : -6);
    return <Leaf key={"l" + i} x={150 + Math.cos(a) * R} y={150 + Math.sin(a) * R} a={deg + 90 + (i % 2 ? 30 : -30)} s={1.1 + rand() * 0.6} c={i % 3 ? "#9aa98a" : "#7f9473"} />;
  };
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true" {...props}>
      <circle className="wreath-ring" cx="150" cy="150" r="118" fill="none" stroke="#7a4a2e" strokeWidth="1.6" pathLength={1} />
      <g className="wreath-flowers">
        {Array.from({ length: 26 }, (_, i) => leafAt(-28 + i * 7.5, i))}
        {[
          [236, 92],
          [246, 110],
          [212, 252],
        ].map(([x, y], i) => (
          <g key={i} fill="#9c2f3b">
            {[0, 1, 2, 3, 4].map((k) => (
              <circle key={k} cx={x + ((k * 7) % 11) - 5} cy={y + ((k * 5) % 9) - 4} r="2.2" />
            ))}
          </g>
        ))}
        <path d="M250 70c4 16 6 30 4 44M258 64c2 12 2 24-2 36" stroke="#b58ea0" strokeWidth="1.2" fill="none" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <ellipse key={k} cx={251 + (k % 2) * 6} cy={70 + k * 7} rx="2.4" ry="3.6" fill="#c9a7b8" />
        ))}
        <Peony x={214} y={222} s={1.45} />
        <Peony x={250} y={176} s={0.85} />
        <Peony x={176} y={252} s={0.7} />
      </g>
    </svg>
  );
}

export function Divider(props: P) {
  return (
    <svg viewBox="0 0 200 14" fill="none" aria-hidden="true" {...props}>
      <path d="M2 7H86M114 7H198" stroke="currentColor" strokeWidth="1" />
      <path d="M100 1c3 3 3 6 0 9-3-3-3-6 0-9zM100 8c3-2 7-2 9 1-3 1-6 0-9-1zM100 8c-3-2-7-2-9 1 3 1 6 0 9-1z" fill="currentColor" />
      <circle cx="100" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

/* ───────── Scene 4: lights, palms, chandeliers ───────── */
function Chandelier({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="chandelier">
      <path d="M0-40V0" stroke="#c9a35a" strokeWidth="1" />
      <path d="M-26 6Q0 26 26 6M-18 14Q0 30 18 14" stroke="#d8b36a" strokeWidth="1.6" fill="none" />
      <ellipse cx="0" cy="2" rx="8" ry="4" fill="#e2bf74" />
      {[-26, -13, 0, 13, 26].map((cx) => (
        <g key={cx}>
          <path d={`M${cx} 6v-8`} stroke="#d8b36a" strokeWidth="1.2" />
          <ellipse cx={cx} cy="-4" rx="1.8" ry="3" fill="#fff4cf" className="flame" />
        </g>
      ))}
      <path d="M-6 26l6 8 6-8" stroke="#d8b36a" strokeWidth="1" fill="none" />
    </g>
  );
}

function Frond({ x, y, a, s, flip }: { x: number; y: number; a: number; s: number; flip?: boolean }) {
  const leaflets = Array.from({ length: 16 }, (_, i) => {
    const t = (i + 1) / 17;
    const px = r1(150 * t);
    const py = r1(90 * t * t);
    const len = r1(46 - t * 26);
    return (
      <g key={i}>
        <path d={`M0 0C${r1(len * 0.2)} -4 ${r1(len * 0.7)} -5 ${len} 0C${r1(len * 0.7)} 5 ${r1(len * 0.2)} 4 0 0Z`} transform={`translate(${px} ${py}) rotate(${r1(70 + t * 25)})`} fill={i % 2 ? "#5f9146" : "#4e7f3a"} />
        <path d={`M0 0C${r1(len * 0.2)} -4 ${r1(len * 0.7)} -5 ${len} 0C${r1(len * 0.7)} 5 ${r1(len * 0.2)} 4 0 0Z`} transform={`translate(${px} ${py}) rotate(${r1(-40 + t * 20)})`} fill={i % 2 ? "#79ad5c" : "#68a04e"} />
      </g>
    );
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0Q80 20 150 90" stroke="#456f33" strokeWidth="2.4" fill="none" />
      {leaflets}
    </g>
  );
}

export function Canopy(props: P) {
  const bulbs = (d: (t: number) => [number, number], n: number, key: string) =>
    Array.from({ length: n }, (_, i) => {
      const [x, y] = d((i + 0.5) / n);
      return <circle key={key + i} className="bulb" cx={r1(x)} cy={r1(y)} r="2.6" style={{ animationDelay: `${-(i % 5) * 0.4}s` }} />;
    });
  const q = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number) => (t: number): [number, number] => [
    (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1,
    (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1,
  ];
  return (
    <svg viewBox="0 0 390 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="bulb-glow">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="1" stopColor="#ffd26a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="#6b5a3a" strokeWidth=".8" fill="none">
        <path d="M0 18Q100 70 200 22T390 20" />
        <path d="M0 44Q90 96 190 50T390 46" />
      </g>
      <g fill="#fff3c2">
        {bulbs(q(0, 18, 100, 70, 200, 22), 12, "a")}
        {bulbs(q(200, 22, 300, -26, 390, 20), 10, "b")}
        {bulbs(q(0, 44, 90, 96, 190, 50), 12, "c")}
        {bulbs(q(190, 50, 290, 4, 390, 46), 10, "d")}
      </g>
      <Frond x={-10} y={-6} a={8} s={0.95} />
      <Frond x={-16} y={30} a={40} s={0.75} />
      <Frond x={400} y={-6} a={-8} s={0.95} flip />
      <Frond x={406} y={30} a={-40} s={0.75} flip />
      <Chandelier x={64} y={96} s={0.85} />
      <Chandelier x={326} y={96} s={0.85} />
      <Chandelier x={195} y={80} s={0.7} />
    </svg>
  );
}

export function Birds(props: P) {
  return (
    <svg viewBox="0 0 60 24" aria-hidden="true" {...props}>
      {[
        [4, 12, 1],
        [24, 4, 0.8],
        [42, 14, 0.9],
      ].map(([x, y, s], i) => (
        <path key={i} className="wing" style={{ animationDelay: `${-i * 0.3}s` }} d="M0 2Q5 1 9 6Q12 1 18 2Q12 3 9 9Q6 3 0 2" transform={`translate(${x} ${y}) scale(${s})`} fill="#5b3b2e" />
      ))}
    </svg>
  );
}

/* ───────── Scene 4: the Mameru stage ───────── */
const MAMA =
  "M62 54C58 42 63 30 72 27C79 24 89 25 94 30C97 34 98 40 96 46L97 50C98 52 99 54 100 55.5L102.5 59" +
  "C101.5 60.5 100 60.8 99 60.6L99.6 62.4L98.4 63.4L99.2 65C99 67 98.6 68.6 97.6 69.6C95 71.5 92.5 72.5 91 73" +
  "L91.5 79C95 82 97 87 97 94L97.5 132C98 136 98 138 98.5 141C102 160 105 184 107 206L58 206" +
  "C59 184 62 160 65 141C63 124 62 104 65 90C66 84 69 80 72 77C68 72 64 64 62 54Z" +
  "M86 204H95L93 282H87ZM69 204H78L76 282H70Z" +
  "M86 280H94C98 283 103 285 107 284C108 283 109 281 108.5 279.5C110 283 109 288 105 290L84 291C83 287 84 283 86 280Z" +
  "M69 281H77C81 284 86 286 90 285.5C91 285 92 283 91.5 282C93 285 92 289 88 291L68 291.5C67 288 67.5 284 69 281Z" +
  "M84 126C90 121 98 116 104 112L109 119C102 124 94 131 88 136Z" +
  "M103.5 114C104 104 108 96 112.5 89C115.5 93 117 103 113.5 116.5C110 118 106 117 103.5 114Z" +
  "M63 52C58 66 54 84 50 102C54 103 57 100 58 96C60 82 63 68 67 56Z";
const MAMI =
  "M144 53L142.5 56C141.5 58 140.5 59.5 139.5 60.5L136.5 64.5C137.5 66 139 66.3 140 66.2L139.4 68L140.6 69" +
  "L139.8 70.6C140 72.6 140.6 74.2 141.8 75.2C144 77 146 77.5 147.5 78L147.2 84C144 87 142.5 92 142.5 98" +
  "C142.5 106 144 112 146 118L146.5 128C140 160 132 220 122 290H196C190 230 180 170 170 130" +
  "C171 110 170 96 166 86C164 80 162 74 160 66C158 58 152 52 144 53Z" +
  "M144 52C145 44 151 39.5 158 39.5C167 40 174 45 177 53C182 72 186 100 189 128C193 168 199 222 206 290H184" +
  "C182 240 176 190 170 150C167 120 166 96 164 80C162 70 158 62 150 58C147 56.5 145.5 55 144 52Z" +
  "M156 124C150 120 142 116 136 113L131.5 120C138 124 146 130 152 134Z" +
  "M137 115C136.5 105 132.5 97 128 90C125 94 123.5 104 127 117.5C130.5 119 134.5 118 137 115Z";

function GiftBasket({ x, y, s }: { x: number; y: number; s: number }) {
  const sari = (sx: number, sy: number, w: number, h: number, body: string, border: string) => (
    <g>
      <rect x={sx} y={sy} width={w} height={h} rx="3" fill={body} />
      <rect x={sx} y={sy} width={w} height="3.5" rx="1.5" fill={border} />
      <rect x={sx} y={sy + h - 3.5} width={w} height="3.5" rx="1.5" fill={border} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="58" rx="70" ry="6" fill="#3c2a22" opacity=".25" />
      {sari(-52, 8, 104, 24, "#b3182a", "#f1c374")}
      {sari(-46, -14, 92, 23, "#1d6b4a", "#f1c374")}
      {sari(-38, -32, 76, 19, "#e9a21c", "#b3182a")}
      <path d="M-66 32C-62 46-52 56-38 58H38C52 56 62 46 66 32Z" fill="#c38d47" />
      <path d="M-66 32C-62 46-52 56-38 58H38C52 56 62 46 66 32" fill="none" stroke="#8a5a25" strokeWidth="1.4" />
      <ellipse cx="0" cy="32" rx="66" ry="6" fill="none" stroke="#e6b96a" strokeWidth="3" />
      <ellipse cx="0" cy="-48" rx="18" ry="15" fill="#8a5a2b" />
      <path d="M-24-42c3 11 13 15 24 15s21-4 24-15c-7 3-15 5-24 5s-17-2-24-5z" fill="#b3182a" stroke="#f1c374" strokeWidth="1" />
      <path d="M-56 40Q0 70 56 40" fill="none" stroke="#f08a1c" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 7" />
    </g>
  );
}

export function Stage(props: P) {
  return (
    <svg viewBox="0 0 390 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="arch-glow" cx=".5" cy=".6" r=".7">
          <stop offset="0" stopColor="#fff5e2" />
          <stop offset=".6" stopColor="#f3dcbf" />
          <stop offset="1" stopColor="#d9b893" />
        </radialGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe8de" />
          <stop offset="1" stopColor="#d8cfc2" />
        </linearGradient>
        <linearGradient id="mama-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7aa35a" />
          <stop offset="1" stopColor="#3f6b34" />
        </linearGradient>
        <linearGradient id="mami-sari" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d2333f" />
          <stop offset="1" stopColor="#8e1626" />
        </linearGradient>
      </defs>
      {/* backdrop: angled side panels and the arched wall */}
      <path d="M0 96L74 60V250L0 276Z" fill="#7d736d" />
      <path d="M390 96L316 60V250L390 276Z" fill="#7d736d" />
      <path d="M74 60H316V250H74Z" fill="#91877f" />
      <path d="M96 250V150a28 28 0 0 1 56 0V250Z" fill="url(#arch-glow)" />
      <path d="M238 250V150a28 28 0 0 1 56 0V250Z" fill="url(#arch-glow)" />
      <path d="M160 250V128a35 35 0 0 1 70 0V250Z" fill="url(#arch-glow)" />
      <Chandelier x={124} y={176} s={0.55} />
      <Chandelier x={266} y={176} s={0.55} />
      <Chandelier x={195} y={150} s={0.7} />
      {/* floor and aisle */}
      <path d="M0 276L74 250H316L390 276V330H0Z" fill="url(#floor)" />
      <path d="M150 250H240L300 330H90Z" fill="#f7f3ee" />
      {/* mama & mami greeting with folded hands, the Mameru gifts between them */}
      <g transform="translate(44 88) scale(0.83)">
        <path d={MAMA} fill="url(#mama-coat)" stroke="#e5bf73" strokeWidth="1.2" />
        <path d="M62 54C58 42 63 30 72 27C79 24 89 25 94 30C97 34 98 40 96 46C86 44 74 46 63 53Z" fill="#ec8f2b" stroke="#c9692a" strokeWidth=".8" />
        <path d="M66 36C74 31 85 31 94 34M63 44C72 38 86 38 96 41" stroke="#ffd27a" strokeWidth="1.3" fill="none" />
        <path d="M66 156H97" stroke="#f1c374" strokeWidth="1.6" />
        <path d={MAMI} fill="url(#mami-sari)" stroke="#e5bf73" strokeWidth="1.2" transform="translate(70 0)" />
        <path d="M196 281C220 285 246 285 266 281" stroke="#f1c374" strokeWidth="2" fill="none" />
        <path d="M150 58C158 62 162 70 164 80C166 96 167 120 170 150C176 190 182 240 184 290" stroke="#e5bf73" strokeWidth="1.3" fill="none" strokeDasharray="0.2 3" strokeLinecap="round" transform="translate(70 0)" />
      </g>
      <GiftBasket x={195} y={284} s={0.66} />
      {/* white flower beds */}
      {[
        [-6, 292, 1.15],
        [44, 310, 0.9],
        [346, 292, 1.15],
        [306, 312, 0.9],
        [-14, 250, 0.8],
        [362, 250, 0.8],
      ].map(([bx, by, s], i) => (
        <g key={i} transform={`translate(${bx} ${by}) scale(${s})`}>
          <ellipse cx="22" cy="18" rx="40" ry="22" fill="#5f7d4c" />
          {Array.from({ length: 22 }, (_, k) => (
            <circle key={k} cx={-12 + ((k * 13) % 68)} cy={2 + ((k * 7) % 26)} r={3 + (k % 3)} fill={k % 4 ? "#fbfaf5" : "#efe6d6"} />
          ))}
        </g>
      ))}
    </svg>
  );
}
