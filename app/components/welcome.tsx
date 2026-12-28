"use client";
// Replaces the reference's photo gallery: the couple, drawn as silhouettes in a
// glowing jharokha, greet guests with folded hands. Pure SVG + CSS, so it is
// crisp at any size and costs a few kilobytes.
import { welcome } from "../content";
import { Diya, cuspedArchPath } from "./ornaments";

const GROOM_BODY =
  "M62 54C58 42 63 30 72 27C79 24 89 25 94 30C97 34 98 40 96 46L97 50C98 52 99 54 100 55.5L102.5 59" +
  "C101.5 60.5 100 60.8 99 60.6L99.6 62.4L98.4 63.4L99.2 65C99 67 98.6 68.6 97.6 69.6C95 71.5 92.5 72.5 91 73" +
  "L91.5 79C95 82 97 87 97 94L97.5 132C98 136 98 138 98.5 141C102 160 105 184 107 206L58 206" +
  "C59 184 62 160 65 141C63 124 62 104 65 90C66 84 69 80 72 77C68 72 64 64 62 54Z";
const GROOM_LEGS =
  "M86 204H95L93 282H87ZM69 204H78L76 282H70Z" +
  "M86 280H94C98 283 103 285 107 284C108 283 109 281 108.5 279.5C110 283 109 288 105 290L84 291C83 287 84 283 86 280Z" +
  "M69 281H77C81 284 86 286 90 285.5C91 285 92 283 91.5 282C93 285 92 289 88 291L68 291.5C67 288 67.5 284 69 281Z";
const GROOM_ARMS =
  "M84 126C90 121 98 116 104 112L109 119C102 124 94 131 88 136Z" +
  "M103.5 114C104 104 108 96 112.5 89C115.5 93 117 103 113.5 116.5C110 118 106 117 103.5 114Z";
const GROOM_TURRA = "M63 52C58 66 54 84 50 102C54 103 57 100 58 96C60 82 63 68 67 56Z";
const GROOM_KALGI = "M88 28C86 20 84 14 86 8C89 13 91 19 90 27Z";

const BRIDE_BODY =
  "M144 53L142.5 56C141.5 58 140.5 59.5 139.5 60.5L136.5 64.5C137.5 66 139 66.3 140 66.2L139.4 68L140.6 69" +
  "L139.8 70.6C140 72.6 140.6 74.2 141.8 75.2C144 77 146 77.5 147.5 78L147.2 84C144 87 142.5 92 142.5 98" +
  "C142.5 106 144 112 146 118L146.5 128C140 160 132 220 122 290H196C190 230 180 170 170 130" +
  "C171 110 170 96 166 86C164 80 162 74 160 66C158 58 152 52 144 53Z";
const BRIDE_VEIL =
  "M144 52C145 44 151 39.5 158 39.5C167 40 174 45 177 53C182 72 186 100 189 128C193 168 199 222 206 290H184" +
  "C182 240 176 190 170 150C167 120 166 96 164 80C162 70 158 62 150 58C147 56.5 145.5 55 144 52Z";
const BRIDE_ARMS =
  "M156 124C150 120 142 116 136 113L131.5 120C138 124 146 130 152 134Z" +
  "M137 115C136.5 105 132.5 97 128 90C125 94 123.5 104 127 117.5C130.5 119 134.5 118 137 115Z";

function Couple() {
  const gold = { stroke: "url(#g-gold)", fill: "none" } as const;
  return (
    <svg className="couple" viewBox="0 0 240 300" aria-hidden="true">
      <defs>
        <linearGradient id="g-silhouette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e1e2c" />
          <stop offset="1" stopColor="#3b0b15" />
        </linearGradient>
        <linearGradient id="g-veil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a2a38" />
          <stop offset="1" stopColor="#4f1220" />
        </linearGradient>
      </defs>
      <g className="couple-groom">
        <path d={GROOM_TURRA} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth=".8" />
        <path d={GROOM_LEGS} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth=".7" />
        <path d={GROOM_BODY} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth="1.1" />
        <path d={GROOM_ARMS} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth=".9" />
        <path d={GROOM_KALGI} fill="#f2c665" />
        <circle cx="89.5" cy="29.5" r="2.3" fill="#d8344a" stroke="#f6d27a" strokeWidth=".8" />
        <path d="M66 36C74 31 85 31 94 34M63 44C72 38 86 38 96 41" {...gold} strokeWidth="1.1" />
        <path d="M59.5 199.5H106.5" {...gold} strokeWidth="1.4" />
        {[98, 106, 114, 122, 130].map((y) => (
          <circle key={y} cx="96.4" cy={y} r="1" fill="#f6d27a" />
        ))}
        <path className="garland" d="M72 79C75 98 84 116 95 124M91 81C94 97 97 110 97.5 121" />
        <path d="M104.5 113.5L108.8 118.6" {...gold} strokeWidth="1.6" />
      </g>
      <g className="couple-bride">
        <path d={BRIDE_BODY} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth="1.1" />
        <path d={BRIDE_VEIL} fill="url(#g-veil)" stroke="url(#g-gold)" strokeWidth="1.1" />
        <path d={BRIDE_ARMS} fill="url(#g-silhouette)" stroke="url(#g-gold)" strokeWidth=".9" />
        <path d="M150 58C158 62 162 70 164 80C166 96 167 120 170 150C176 190 182 240 184 290" {...gold} strokeWidth="1.3" strokeDasharray="0.2 3" strokeLinecap="round" />
        <circle cx="139" cy="67" r="2.7" {...gold} strokeWidth=".9" />
        <path d="M146 44V50" {...gold} strokeWidth=".9" />
        <circle cx="146" cy="51.5" r="1.8" fill="#f6d27a" />
        <circle cx="154.5" cy="70.5" r="1.6" fill="#f6d27a" />
        <path d="M126 281C150 285 176 285 196 281M128 271C151 275 174 275 194 271" {...gold} strokeWidth="1.3" />
        <path d="M135.5 115.5L132 120.5M134 114L130.5 119" {...gold} strokeWidth="1.3" />
        <path className="garland" d="M160 77C157 96 151 114 145 121M147.5 85C147 99 146 110 145 119" />
      </g>
    </svg>
  );
}

function Jharokha() {
  const outer = cuspedArchPath(300, 420, 6, 5);
  const inner = cuspedArchPath(300, 420, 18, 5);
  return (
    <svg className="jharokha" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="g-sanctum" cx=".5" cy=".62" r=".62">
          <stop offset="0" stopColor="#fff8e4" />
          <stop offset=".45" stopColor="#ffe0a0" />
          <stop offset=".8" stopColor="#f3a95c" />
          <stop offset="1" stopColor="#c96b3a" />
        </radialGradient>
      </defs>
      <path d={inner + " Z"} fill="url(#g-sanctum)" />
      <path className="jharokha-line" d={outer} fill="none" stroke="url(#g-gold)" strokeWidth="6" pathLength={1} />
      <path className="jharokha-line" d={inner} fill="none" stroke="#c99a55" strokeWidth="1.4" pathLength={1} />
    </svg>
  );
}

export function Welcome() {
  return (
    <section id="swagatam" className="welcome">
      <p className="script-eyebrow" data-reveal>
        {welcome.eyebrow}
      </p>
      <h2 className="title" data-reveal>
        {welcome.title}
      </h2>
      <div className="welcome-stage" data-welcome>
        <Jharokha />
        <span className="welcome-rays" aria-hidden="true" />
        <span className="bell bell-l" aria-hidden="true" />
        <span className="bell bell-r" aria-hidden="true" />
        <Couple />
        <div className="welcome-sill" aria-hidden="true">
          <Diya className="diya" />
          <Diya className="diya" />
          <Diya className="diya" />
        </div>
      </div>
      <figure className="tahuko" data-reveal>
        <figcaption className="kicker">{welcome.label}</figcaption>
        <blockquote>
          {welcome.couplet.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </blockquote>
        {welcome.names && <p className="tahuko-names">{welcome.names}</p>}
      </figure>
    </section>
  );
}
