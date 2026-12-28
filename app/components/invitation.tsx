"use client";
// Client root: owns the opened state, the reveal/parallax scroll effects,
// the menu, the music control and the toast.
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { nav } from "../content";
import { Celebrations } from "./celebrations";
import { Closing, Monogram, Rsvp } from "./finale";
import { Gateway } from "./gateway";
import { MusicProvider, MusicToggle, useMusic } from "./music";
import { Opening } from "./opening";
import { GoldDefs, Icon } from "./ornaments";
import { Blessings, Countdown, Invocation } from "./sections";
import { Welcome } from "./welcome";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <nav className={"menu" + (open ? " open" : "")} aria-label="Sections">
      <button type="button" className="menu-btn" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <Icon.close /> : <Icon.menu />}
      </button>
      <ul hidden={!open}>
        {nav.map(([id, label]) => (
          <li key={id}>
            <a href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <i key={i} className={i % 3 === 2 ? "leaf" : "petal"} />
      ))}
    </div>
  );
}

function Body({ rsvpPhone }: { rsvpPhone: string }) {
  const [opened, setOpened] = useState(false);
  const [notice, setNotice] = useState("");
  const main = useRef<HTMLElement>(null);
  const music = useMusic();

  useEffect(() => {
    document.documentElement.classList.toggle("is-sealed", !opened);
    if (opened) requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [opened]);

  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(""), 2600);
    return () => clearTimeout(id);
  }, [notice]);

  // Scroll-driven reveals and parallax, created once the invitation is open.
  useGSAP(
    () => {
      if (!opened) return;
      ScrollTrigger.config({ ignoreMobileResize: true });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".roller-bottom", {
          autoAlpha: 0,
          y: 24,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "+=90", scrub: true },
        });
        gsap.to(".hero-scene", {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-names", {
          yPercent: -40,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.set("[data-reveal]", { autoAlpha: 0, y: 22 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(els, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.08, overwrite: true }),
        });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 82%", once: true } });
          tl.fromTo(card.querySelector("[data-art]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" })
            .fromTo(card.querySelector(".ceremony-art-inner"), { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 0)
            .fromTo(card.querySelector("[data-crown]"), { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "back.out(1.6)" }, 0.55)
            .fromTo(card.querySelector(".panel-frame"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out" }, 0.45);
        });
        gsap.utils.toArray<HTMLElement>(".ceremony-art-inner").forEach((el) =>
          gsap.fromTo(el, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }),
        );
        const w = document.querySelector("[data-welcome]");
        if (w) {
          gsap.timeline({ scrollTrigger: { trigger: w, start: "top 75%", once: true, onEnter: () => w.classList.add("is-live") } })
            .fromTo(".jharokha-line", { strokeDashoffset: 1, strokeDasharray: "1 1" }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
            .fromTo(".couple", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 0.6)
            .fromTo(".welcome-sill", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 1.1);
        }
        gsap.fromTo(".pond img", { yPercent: 8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".pond", start: "top bottom", end: "bottom bottom", scrub: true } });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        document.querySelector("[data-welcome]")?.classList.add("is-live");
      });
      return () => mm.revert();
    },
    { scope: main, dependencies: [opened] },
  );

  return (
    <main ref={main} className={"invite" + (opened ? " is-open" : "")}>
      <GoldDefs />
      <Opening opened={opened} onOpen={music.start} onOpened={() => setOpened(true)} />
      <div className="content" inert={!opened}>
        <Invocation />
        <Blessings />
        <Countdown />
        <Gateway enabled={opened} />
        <Celebrations />
        <Welcome />
        {rsvpPhone && <Rsvp phone={rsvpPhone} />}
        <Monogram onNotice={setNotice} />
        <Closing onNotice={setNotice} />
      </div>
      {opened && (
        <>
          <Menu />
          <MusicToggle />
          <Petals />
        </>
      )}
      <output className={"toast" + (notice ? " show" : "")} aria-live="polite">
        {notice}
      </output>
    </main>
  );
}

export function Invitation({ music, rsvpPhone }: { music: string | null; rsvpPhone: string }) {
  return (
    <MusicProvider src={music}>
      <Body rsvpPhone={rsvpPhone} />
    </MusicProvider>
  );
}
