"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { blessings, couple, goodToKnow, invocation, mapUrl, wedding } from "../content";
import { ArchTop, Divider, GaneshaMark, Icon, Star, Sunburst } from "./ornaments";

export function Invocation() {
  return (
    <section id="invitation" className="invocation">
      <div className="arch">
        <ArchTop className="arch-top" aria-hidden="true" />
        <div className="arch-body">
          <p className="salutation" lang="sa" data-reveal>
            {invocation.salutation}
          </p>
          <GaneshaMark className="ganesha" data-reveal aria-label="Lord Ganesha" role="img" />
          <p className="shloka" lang="sa" data-reveal>
            {invocation.shloka[0]}
            <br />
            {invocation.shloka[1]}
          </p>
          <p className="shloka-meaning" data-reveal>
            {invocation.shlokaMeaning}
          </p>
          <Divider className="divider" aria-hidden="true" data-reveal />
          <p className="hosts" data-reveal>
            {invocation.hosts}
          </p>
          <p className="request" data-reveal>
            {invocation.request}
          </p>
          <h2 className="person" data-reveal>
            {couple.groom}
          </h2>
          <p className="parents" data-reveal>
            {invocation.groomParents}
          </p>
          <p className="script-and" data-reveal>
            {invocation.joiner}
          </p>
          <h2 className="person" data-reveal>
            {couple.bride}
          </h2>
          <p className="parents" data-reveal>
            {invocation.brideParents}
            <span>{invocation.brideHome}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Blessings() {
  return (
    <section id="blessings" className="blessings">
      <div className="garden" aria-hidden="true">
        <Image src="/art/garden.webp" alt="" fill sizes="(max-width: 480px) 100vw, 480px" />
      </div>
      <div className="blessings-body">
        <Star className="mini-star" data-reveal aria-hidden="true" />
        <p className="kicker" data-reveal>
          {blessings.kicker}
        </p>
        <h2 className="title-sm" data-reveal>
          {blessings.intro}
        </h2>
        <p className="mosal-note" data-reveal>
          {blessings.note}
        </p>
        {blessings.groups.map((g) => (
          <div key={g.title} className="elder" data-reveal>
            <p className="elder-title">
              {g.title} <span>· {g.gloss}</span>
            </p>
            {g.names.map((n) => (
              <p key={n} className="elder-name">
                {n}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const UNITS = [
  ["Days", 86400],
  ["Hours", 3600],
  ["Minutes", 60],
  ["Seconds", 1],
] as const;

function useCountdown(target: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const t = Date.parse(target);
    const tick = () => setLeft(Math.floor((t - Date.now()) / 1000));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export function Countdown() {
  const left = useCountdown(wedding.countdownTo);
  const state = left === null || left > 0 ? "before" : left > -86400 ? "today" : "after";
  return (
    <section id="countdown" className="countdown">
      <Sunburst className="sunburst" aria-hidden="true" data-reveal />
      <p className="script-eyebrow" data-reveal>
        until we meet
      </p>
      <h2 className="title" data-reveal>
        {state === "before" ? "Counting the days" : state === "today" ? "The day is here" : "Forever begins"}
      </h2>
      <p className="subtitle" data-reveal>
        {state === "before" ? "to the wedding day" : state === "today" ? "Raj & Hardi are getting married today" : "Thank you for your blessings"}
      </p>
      {state === "before" && (
        <div className="clock" data-reveal role="timer" aria-live="off">
          {UNITS.map(([label, secs], i) => {
            const v = left === null ? null : i === 0 ? Math.floor(left / secs) : Math.floor(left / secs) % (i === 1 ? 24 : 60);
            return (
              <div key={label} className="clock-cell">
                <span className="clock-num">{v === null ? "––" : String(v).padStart(2, "0")}</span>
                <span className="clock-label">{label}</span>
              </div>
            );
          })}
        </div>
      )}

      <Sunburst className="sunburst small" aria-hidden="true" data-reveal />
      <h2 className="title" data-reveal>
        Good to know
      </h2>
      <div className="know" data-reveal>
        {goodToKnow.map((k) => {
          const I = Icon[k.icon];
          return (
            <div key={k.title} className="know-col">
              <span className="know-icon">
                <I />
              </span>
              <h3>{k.title}</h3>
              {k.lines.map((l, i) => (
                <p key={l} className={i ? "muted" : undefined}>
                  {l}
                </p>
              ))}
              {"map" in k && k.map && (
                <a className="know-link" href={mapUrl(k.map)} target="_blank" rel="noopener noreferrer">
                  Map
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
