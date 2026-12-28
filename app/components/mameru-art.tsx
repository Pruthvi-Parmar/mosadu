// The Mameru gifts, drawn in SVG for the ceremony card: folded saris in a
// woven chhab, a shriphal in red cloth, a brass kalash, bangles, marigolds
// and diyas. Sized to the scalloped art window (300×306).
import { Diya } from "./ornaments";

function Sari({ x, y, w, h, body, border }: { x: number; y: number; w: number; h: number; body: string; border: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={body} />
      <rect x={x} y={y} width={w} height="4.5" rx="2" fill={border} />
      <rect x={x} y={y + h - 4.5} width={w} height="4.5" rx="2" fill={border} />
      {Array.from({ length: Math.floor(w / 13) }, (_, i) => (
        <circle key={i} cx={x + 8 + i * 13} cy={y + h / 2} r="1.7" fill={border} opacity=".8" />
      ))}
      <path d={`M${x + w - 14} ${y + 2}v${h - 4}`} stroke="#000" strokeOpacity=".15" strokeWidth="2" />
    </g>
  );
}

export function MameruArt({ label }: { label: string }) {
  const bangles = ["#b3182a", "#f2c45a", "#1d6b4a", "#b3182a", "#f2c45a", "#1d6b4a", "#b3182a"];
  return (
    <svg className="mameru-art" viewBox="0 0 300 306" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <radialGradient id="mam-bg" cx=".5" cy=".55" r=".75">
          <stop offset="0" stopColor="#fff7e1" />
          <stop offset=".45" stopColor="#fbd99a" />
          <stop offset=".8" stopColor="#ef9f5a" />
          <stop offset="1" stopColor="#c8673a" />
        </radialGradient>
        <linearGradient id="mam-wicker" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a45a" />
          <stop offset="1" stopColor="#9a6327" />
        </linearGradient>
        <linearGradient id="mam-bajot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a31c2c" />
          <stop offset="1" stopColor="#6d1020" />
        </linearGradient>
        <clipPath id="mam-basket">
          <path d="M72 214C76 230 88 244 104 246H196C212 244 224 230 228 214Z" />
        </clipPath>
      </defs>

      <rect width="300" height="306" fill="url(#mam-bg)" />
      {/* soft rays */}
      <g opacity=".28" stroke="#fff6d8" strokeWidth="5">
        {Array.from({ length: 14 }, (_, i) => {
          const a = Math.PI * (0.06 + (i / 13) * 0.88);
          return <line key={i} x1="150" y1="150" x2={+(150 - Math.cos(a) * 240).toFixed(1)} y2={+(150 - Math.sin(a) * 240).toFixed(1)} />;
        })}
      </g>

      {/* toran: marigold strands and mango leaves */}
      <path d="M0 30Q75 74 150 34T300 30" fill="none" stroke="#f08a1c" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.1 8.5" />
      <path d="M0 18Q75 60 150 22T300 18" fill="none" stroke="#f7c22c" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 8" />
      {[38, 92, 150, 208, 262].map((x, i) => (
        <path key={x} d={`M${x} ${i % 2 ? 46 : 40}c-6 10-6 20 0 30 6-10 6-20 0-30z`} fill="#3f8a3a" stroke="#2a5f27" strokeWidth=".8" />
      ))}

      {/* bajot (low red stool) */}
      <rect x="40" y="244" width="220" height="16" rx="3" fill="url(#mam-bajot)" />
      <path d="M44 248H256M44 256H256" stroke="#f1c374" strokeWidth="1.2" />
      <path d="M54 260v24M246 260v24" stroke="#6d1020" strokeWidth="9" strokeLinecap="round" />
      <path d="M54 262v18M246 262v18" stroke="#f1c374" strokeWidth="1.2" />

      {/* kalash with mango leaves and coconut */}
      <g>
        <ellipse cx="58" cy="243" rx="26" ry="4" fill="#5e1a14" opacity=".35" />
        <path d="M34 214a24 26 0 1 0 48 0a24 26 0 1 0-48 0" fill="url(#g-gold)" />
        <path d="M46 186h24l-4 10H50z" fill="url(#g-gold)" />
        <ellipse cx="58" cy="186" rx="15" ry="4" fill="#f6dc8e" />
        <path d="M36 214h44" stroke="#8a5517" strokeWidth="1.2" />
        <path d="M44 222q14 8 28 0" stroke="#b3182a" strokeWidth="2.2" fill="none" />
        {[-48, -24, 0, 24, 48].map((r) => (
          <path key={r} d="M58 184c-5-10-5-22 0-30 5 8 5 20 0 30z" fill="#3f8a3a" stroke="#2a5f27" strokeWidth=".7" transform={`rotate(${r} 58 184)`} />
        ))}
        <ellipse cx="58" cy="168" rx="12" ry="14" fill="#8a5a2b" />
        <path d="M52 158c4 4 8 4 12 0" stroke="#5c3a17" strokeWidth="1.4" fill="none" />
      </g>

      {/* bangles on a stand */}
      <g>
        <rect x="236" y="166" width="16" height="78" rx="3" fill="#7a4a1c" />
        {bangles.map((c, i) => (
          <ellipse key={i} cx="244" cy={178 + i * 9} rx="19" ry="5.5" fill="none" stroke={c} strokeWidth="4" />
        ))}
        <ellipse cx="244" cy="244" rx="22" ry="4" fill="#5e1a14" opacity=".35" />
      </g>

      {/* chhab: woven basket with folded saris */}
      <ellipse cx="150" cy="248" rx="86" ry="6" fill="#5e1a14" opacity=".3" />
      <Sari x={90} y={184} w={120} h={30} body="#b3182a" border="#f1c374" />
      <Sari x={96} y={158} w={108} h={28} body="#1d6b4a" border="#f1c374" />
      <Sari x={104} y={136} w={92} h={24} body="#e9a21c" border="#b3182a" />
      <path d="M72 214C76 230 88 244 104 246H196C212 244 224 230 228 214Z" fill="url(#mam-wicker)" />
      <g clipPath="url(#mam-basket)" stroke="#7b4a17" strokeOpacity=".55" strokeWidth="1.3">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={"a" + i} d={`M${60 + i * 9} 210l18 40`} />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <path key={"b" + i} d={`M${78 + i * 9} 210l-18 40`} />
        ))}
      </g>
      <ellipse cx="150" cy="214" rx="78" ry="8" fill="none" stroke="#e6b96a" strokeWidth="4" />

      {/* shriphal: coconut wrapped in red cloth, with a gold swastik */}
      <g>
        <ellipse cx="150" cy="116" rx="24" ry="20" fill="#8a5a2b" />
        <path d="M134 104c10-8 22-8 32 0" stroke="#5c3a17" strokeWidth="1.6" fill="none" />
        <path d="M124 122c4 14 16 18 26 18s22-4 26-18c-8 4-17 6-26 6s-18-2-26-6z" fill="#b3182a" stroke="#f1c374" strokeWidth="1.4" />
        <g stroke="#f6d27a" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M150 124v10M145 129h10M150 124h4M150 134h-4M145 129v-4M155 129v4" />
        </g>
        <circle cx="150" cy="104" r="2.6" fill="#d8344a" />
      </g>

      {/* marigold garland across the basket */}
      <path d="M76 224Q150 262 224 224" fill="none" stroke="#f08a1c" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 8" />
      <path d="M84 230Q150 260 216 230" fill="none" stroke="#f7c22c" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 7" />

      {/* sparkles */}
      <g fill="#fffbe6" className="mameru-twinkle">
        {[
          [110, 92],
          [196, 100],
          [228, 140],
          [76, 130],
          [170, 76],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 5}l1.4 3.6 3.6 1.4-3.6 1.4L${x} ${y + 5}l-1.4-3.6-3.6-1.4 3.6-1.4z`} style={{ animationDelay: `${-i * 0.7}s` }} />
        ))}
      </g>

      {/* diyas */}
      <Diya x={8} y={262} width={40} height={44} />
      <Diya x={252} y={262} width={40} height={44} />
    </svg>
  );
}
