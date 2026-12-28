"use client";
// The Mameru invitation as a five-scene reel: full-screen scenes that snap
// one at a time, each building itself (wipes, pops, the wreath drawing) when
// it comes into view. After the opening tap it advances on its own at the
// reference reel's pace until the guest touches the screen.
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { bhanej, hosts, mameru, scenes, TBA } from "../content";
import { Birds, Canopy, Divider, Mandala, MantraRing, Stage, Vines, Wreath } from "./art";
import { MusicProvider, MusicToggle, useMusic } from "./music";

// Seconds each scene stays before moving on (from the reference reel).
const DWELL = [7.5, 6.5, 7.5, 10];

function Wipe({ d, children, className = "" }: { d: number; children: React.ReactNode; className?: string }) {
  return (
    <span className={"reveal " + className} style={{ "--d": `${d}s` } as React.CSSProperties}>
      {children}
    </span>
  );
}

function Paper() {
  return <div className="paper" aria-hidden="true" />;
}

function Foot() {
  return (
    <div className="foot" aria-hidden="true">
      <Image src="/art/chhatri.webp" alt="" fill sizes="(max-width: 480px) 100vw, 480px" />
    </div>
  );
}

function Body() {
  const [opened, setOpened] = useState(false);
  const music = useMusic();
  const root = useRef<HTMLElement>(null);
  const manual = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((i: number) => {
    const el = root.current?.querySelectorAll<HTMLElement>(".scene")[i];
    if (el) window.scrollTo({ top: el.offsetTop, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-sealed", !opened);
    if (!opened) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const list = [...(root.current?.querySelectorAll<HTMLElement>(".scene") ?? [])];

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          const i = list.indexOf(el);
          if (e.intersectionRatio >= 0.6) {
            if (!el.classList.contains("is-active")) el.classList.add("is-active");
            if (timer.current) clearTimeout(timer.current);
            if (!manual.current && !reduce && i < list.length - 1) {
              timer.current = setTimeout(() => goTo(i + 1), DWELL[i] * 1000);
            }
          } else if (e.intersectionRatio < 0.15) {
            el.classList.remove("is-active");
          }
        }
      },
      { threshold: [0, 0.15, 0.6, 1] },
    );
    list.forEach((s) => io.observe(s));

    // Any touch, wheel or key hands control to the guest.
    const stop = () => {
      manual.current = true;
      if (timer.current) clearTimeout(timer.current);
    };
    const add = () => ["touchstart", "wheel", "keydown", "mousedown"].forEach((t) => window.addEventListener(t, stop, { passive: true }));
    const t0 = setTimeout(add, 400);
    return () => {
      io.disconnect();
      clearTimeout(t0);
      if (timer.current) clearTimeout(timer.current);
      ["touchstart", "wheel", "keydown", "mousedown"].forEach((t) => window.removeEventListener(t, stop));
    };
  }, [opened, goTo]);

  const open = () => {
    if (opened) return;
    music.start(); // inside the gesture, as mobile browsers require
    window.scrollTo(0, 0);
    setOpened(true);
  };

  const hasDate = Boolean(mameru.day);
  const hasVenue = Boolean(mameru.venue);

  return (
    <main ref={root} className={"reel" + (opened ? " is-open" : "")}>
      {/* 1 · Shree Ganesh */}
      <section className="scene s-prayer" aria-label="Shree Ganeshay Namah">
        <Paper />
        <Vines variant="prayer" className="vines" />
        <div className="medallion">
          <MantraRing text={scenes.prayer.mantra} className="mantra fx-fade" style={{ "--d": "0.9s" } as React.CSSProperties} />
          <div className="mandala-wrap">
            <Mandala className="mandala" />
          </div>
          <div className="ganesha fx-pop" style={{ "--d": "0.45s" } as React.CSSProperties}>
            <Image src="/art/ganesha.webp" alt="Lord Ganesha" fill priority sizes="200px" />
          </div>
        </div>
        <div className="palace" aria-hidden="true">
          <Image src="/art/palace.webp" alt="" fill priority sizes="(max-width: 480px) 150vw, 720px" />
        </div>
        <div className="txt prayer-txt" lang="sa">
          <p className="salutation">
            <Wipe d={1.2}>{scenes.prayer.salutation}</Wipe>
          </p>
          <p className="shloka">
            <Wipe d={1.8}>{scenes.prayer.shloka[0]}</Wipe>
            <Wipe d={2.4}>{scenes.prayer.shloka[1]}</Wipe>
          </p>
        </div>
        {!opened && (
          <button type="button" className="open-btn" onClick={open}>
            <span>Tap to open</span>
            <small>(મોસાળું આમંત્રણ)</small>
          </button>
        )}
      </section>

      {/* 2 · the family welcomes you */}
      <section className="scene s-welcome" aria-label={`${hosts.family.join(" ")} — ${scenes.welcome.line}`}>
        <Paper />
        <Vines className="vines" />
        <div className="wreath">
          <Wreath className="wreath-svg" />
          <h1 className="family">
            <Wipe d={0.9}>{hosts.family[0]}</Wipe>
            <Wipe d={1.5}>{hosts.family[1]}</Wipe>
          </h1>
        </div>
        <div className="txt welcome-txt">
          <p className="green-bold">
            <Wipe d={2.2}>{scenes.welcome.line}</Wipe>
          </p>
          <p className="gu" lang="gu">
            <Wipe d={2.8}>{scenes.welcome.gujarati}</Wipe>
          </p>
        </div>
        <Foot />
      </section>

      {/* 3 · the Mosaalu of our Bhanej */}
      <section className="scene s-solicit" aria-label={`Mosaalu of ${bhanej.name}`}>
        <Paper />
        <Vines className="vines" />
        <div className="txt solicit-txt">
          <p className="body">
            {scenes.solicit.lines.map((l, i) => (
              <Wipe key={l} d={0.3 + i * 0.3}>
                {l}
              </Wipe>
            ))}
          </p>
          <p className="occasion">
            <Wipe d={1.2}>{scenes.solicit.occasion}</Wipe>
          </p>
          <p className="body">
            <Wipe d={1.5}>{scenes.solicit.of}</Wipe>
          </p>
          <h2 className="name">
            <Wipe d={1.8}>{bhanej.name}</Wipe>
          </h2>
          <p className="body parents">
            {bhanej.parents.map((l, i) => (
              <Wipe key={l} d={2.4 + i * 0.4}>
                {l}
              </Wipe>
            ))}
          </p>
        </div>
        <Foot />
      </section>

      {/* 4 · Mameru ceremony */}
      <section className="scene s-ceremony" aria-label={scenes.ceremony.title}>
        <div className="sky" aria-hidden="true" />
        <Canopy className="canopy" />
        <Birds className="birds" />
        <div className="txt ceremony-txt">
          <h2 className="script-title">
            <Wipe d={0.3}>{scenes.ceremony.title}</Wipe>
          </h2>
          <p className="gu" lang="gu">
            <Wipe d={0.9}>{scenes.ceremony.gujarati}</Wipe>
          </p>
          <Divider className="divider fx-fade" style={{ "--d": "1.2s" } as React.CSSProperties} />
          {hasDate ? (
            <p className="date fx-fade" style={{ "--d": "1.3s" } as React.CSSProperties}>
              <b>{mameru.month}</b>
              <span className="day">{mameru.day}</span>
              <b>{mameru.year}</b>
            </p>
          ) : (
            <p className="date tba fx-fade" style={{ "--d": "1.5s" } as React.CSSProperties}>
              Date {TBA.toLowerCase()}
            </p>
          )}
          <p className="body">
            <Wipe d={1.7}>{mameru.dayTime || "Day and time to follow"}</Wipe>
          </p>
          <Divider className="divider fx-fade" style={{ "--d": "2s" } as React.CSSProperties} />
          <p className="body venue-label">
            <Wipe d={2.2}>{scenes.ceremony.venueLabel}</Wipe>
          </p>
          <p className="green-bold venue">
            <Wipe d={2.5}>{hasVenue ? mameru.venue : TBA}</Wipe>
          </p>
          {mameru.address.map((l, i) => (
            <p key={l} className="body">
              <Wipe d={2.9 + i * 0.3}>{l}</Wipe>
            </p>
          ))}
          {mameru.map && (
            <a className="map-link fx-fade" style={{ "--d": "3.4s" } as React.CSSProperties} href={mameru.map} target="_blank" rel="noopener noreferrer">
              View location
            </a>
          )}
        </div>
        <div className="stage fx-focus" style={{ "--d": "1s" } as React.CSSProperties} aria-hidden="true">
          <Stage />
        </div>
      </section>

      {/* 5 · awaiting your presence */}
      <section className="scene s-closing" aria-label={scenes.closing.title}>
        <Paper />
        <Vines className="vines" />
        <div className="txt closing-txt">
          <h2 className="script-title green">
            <Wipe d={0.4} className="slow">
              {scenes.closing.title}
            </Wipe>
          </h2>
          <Divider className="divider fx-fade" style={{ "--d": "1.6s" } as React.CSSProperties} />
          <p className="compliments">
            <Wipe d={2}>{scenes.closing.compliments}</Wipe>
          </p>
          <div className="hosts">
            {hosts.groups.map((group, g) => (
              <p key={group[0]} className="body host-group">
                {group.map((n, i) => (
                  <Wipe key={n} d={2.5 + (g * 2 + i) * 0.3}>
                    {n}
                  </Wipe>
                ))}
              </p>
            ))}
          </div>
        </div>
        <Foot />
      </section>

      {opened && <MusicToggle />}
      <div className={"swipe-hint" + (opened ? " show" : "")} aria-hidden="true">
        <i />
      </div>
    </main>
  );
}

export function Reel({ music }: { music: string | null }) {
  return (
    <MusicProvider src={music}>
      <Body />
    </MusicProvider>
  );
}
