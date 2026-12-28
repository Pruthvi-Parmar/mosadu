"use client";
import Image from "next/image";
import { celebrationsIntro, ceremonies, mapUrl, TBA, type Ceremony } from "../content";
import { MameruArt } from "./mameru-art";
import { Crown, Divider, Icon, cuspedArchPath } from "./ornaments";

// Scalloped (multifoil) window shape for the ceremony paintings, as a mask.
const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 306' preserveAspectRatio='none'><path d='${cuspedArchPath(300, 306, 1, 4)} L299 306 L1 306 Z'/></svg>`,
)}")`;
const maskStyle = { WebkitMaskImage: ARCH_MASK, maskImage: ARCH_MASK } as React.CSSProperties;

// Carved gold frame for the burgundy panels (used as a CSS border-image).
const beads = (pos: (t: number) => [number, number]) =>
  [40, 48, 56].map((t) => {
    const [x, y] = pos(t);
    return `<circle cx='${x}' cy='${y}' r='${t === 48 ? 5.5 : 2.4}'/>`;
  });
const FRAME_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'>
<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f7dc92'/><stop offset='.3' stop-color='#c58d36'/><stop offset='.55' stop-color='#f3d384'/><stop offset='.8' stop-color='#b47b2a'/><stop offset='1' stop-color='#f0cd7a'/></linearGradient></defs>
<path fill='url(#g)' fill-rule='evenodd' d='M0 0H96V96H0ZM30 30V66H66V30Z'/>
<g fill='none' stroke='#6e3f0e' stroke-opacity='.75' stroke-width='1.2'><rect x='2.5' y='2.5' width='91' height='91'/><rect x='27.5' y='27.5' width='41' height='41'/><rect x='6' y='6' width='84' height='84' stroke-opacity='.35'/></g>
<g fill='#8a5517' fill-opacity='.6'>${[...beads((t) => [t, 15]), ...beads((t) => [t, 81]), ...beads((t) => [15, t]), ...beads((t) => [81, t])].join("")}</g>
<g fill='#fff4c8' fill-opacity='.7'>${[[46.5, 13.5], [46.5, 79.5], [13.5, 46.5], [79.5, 46.5]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='1.6'/>`).join("")}</g>
${[[15, 15], [81, 15], [15, 81], [81, 81]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='8.5' fill='#f3d27f' stroke='#6e3f0e' stroke-opacity='.7'/><circle cx='${x}' cy='${y}' r='4.6' fill='#a3162a'/><circle cx='${x - 1.4}' cy='${y - 1.4}' r='1.4' fill='#ffd6d6' fill-opacity='.8'/>`).join("")}
</svg>`;
const frameStyle = { borderImageSource: `url("data:image/svg+xml,${encodeURIComponent(FRAME_SVG)}")` } as React.CSSProperties;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="row">
      <span className="row-label">{label}</span>
      <span className="row-value">{children}</span>
    </div>
  );
}

function CeremonyCard({ c }: { c: Ceremony }) {
  return (
    <article id={c.id} className="ceremony" data-card>
      <div className="ceremony-art" style={maskStyle}>
        <div className="ceremony-art-reveal" style={maskStyle} data-art>
          <div className="ceremony-art-inner">
            {c.art === "mameru" ? (
              <MameruArt label={c.artAlt} />
            ) : (
              <Image src={c.art} alt={c.artAlt} fill sizes="(max-width: 480px) 92vw, 440px" />
            )}
          </div>
        </div>
      </div>
      <div className="ceremony-panel">
        <Crown className="ceremony-crown" aria-hidden="true" data-crown />
        <div className="panel-frame" style={frameStyle}>
          <div className="panel-inner">
            <p className="panel-date">{c.date}</p>
            <h3 className="panel-title">
              {c.name}
              {c.subtitle && <span>{c.subtitle}</span>}
            </h3>
            <Divider className="panel-divider" aria-hidden="true" />
            <Row label="Time">{c.time}</Row>
            {c.tithi && <Row label="Tithi">{c.tithi}</Row>}
            {!c.place && !c.to && c.time === TBA && <Row label="Venue">{TBA}</Row>}
            {c.place && (
              <Row label={c.place.label}>
                {c.place.lines.map((l) => (
                  <span key={l} className="line">
                    {l}
                  </span>
                ))}
              </Row>
            )}
            {c.to && (
              <Row label={c.to.label}>
                {c.to.lines.map((l) => (
                  <span key={l} className="line">
                    {l}
                  </span>
                ))}
              </Row>
            )}
            <p className="panel-about">{c.about}</p>
            {c.names && <p className="panel-names">{c.names}</p>}
            {(c.to || c.place) && (
              <div className="panel-links">
                {c.place && (
                  <a href={mapUrl(c.place.map)} target="_blank" rel="noopener noreferrer">
                    {c.to ? "Residence" : "View location"} <Icon.arrow aria-hidden="true" />
                  </a>
                )}
                {c.to && (
                  <a href={mapUrl(c.to.map)} target="_blank" rel="noopener noreferrer">
                    Wedding venue <Icon.arrow aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Celebrations() {
  return (
    <section id="celebrations" className="celebrations">
      <p className="script-eyebrow" data-reveal>
        {celebrationsIntro.eyebrow}
      </p>
      <h2 className="title" data-reveal>
        {celebrationsIntro.title}
      </h2>
      <p className="subtitle" data-reveal>
        {celebrationsIntro.subtitle}
      </p>
      {ceremonies.map((c) => (
        <CeremonyCard key={c.id} c={c} />
      ))}
    </section>
  );
}
