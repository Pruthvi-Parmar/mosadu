"use client";
// Cover (sealed scroll) + hero (unrolled painting). The opening timeline is
// timed against the reference recording at 30 fps:
//   tap → text, threads and tassels drop (≈0–0.35s) → seal glows out →
//   barrel squashes to a thin rod (≈0.35–0.5s) → rod doubles (≈0.75s) →
//   rollers part from the centre revealing the painting (≈0.95–1.9s) →
//   the toran rides down with the top roller, names rise.
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { couple, cover, hero } from "../content";
import { Roller, ScrollBody, Seal, Tassel, Thread } from "./ornaments";
import { Temple } from "./temple";

gsap.registerPlugin(useGSAP);

export function Opening({ opened, onOpen, onOpened }: { opened: boolean; onOpen: () => void; onOpened: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const { contextSafe } = useGSAP({ scope: root });

  const open = contextSafe(() => {
    if (busy.current || opened) return;
    busy.current = true;
    onOpen(); // starts the music inside the gesture
    window.scrollTo(0, 0);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(root);
    const hero = q(".hero")[0] as HTMLElement;
    const H = hero.offsetHeight;
    const mid = H / 2;
    const rollerH = (q(".roller-top")[0] as HTMLElement).offsetHeight;

    if (reduce) {
      gsap.set(q(".cover"), { autoAlpha: 0 });
      gsap.set(q(".hero-paper"), { clipPath: "none" });
      gsap.set(q(".roller"), { autoAlpha: 1, y: 0 });
      gsap.set(q(".hero-reveal"), { autoAlpha: 1, y: 0 });
      onOpened();
      return;
    }

    const paper = q(".hero-paper")[0] as HTMLElement;
    const gap = { top: mid - 5, bottom: H - mid - 5 };
    const clip = () => {
      paper.style.clipPath = `inset(${gap.top.toFixed(1)}px 0px ${gap.bottom.toFixed(1)}px 0.01px)`;
    };
    const tl = gsap.timeline({ defaults: { ease: "power2.out" }, onComplete: onOpened });
    tl.to(q(".cover-ripple"), { scale: 2.2, autoAlpha: 0, duration: 0.5, ease: "power1.out" }, 0)
      .to(q(".cover-text"), { autoAlpha: 0, y: -10, duration: 0.14, ease: "power1.in" }, 0)
      .to(q(".cover-thread"), { autoAlpha: 0, scaleY: 0.2, duration: 0.12 }, 0.02)
      .to(q(".cover-tassel"), { y: 46, autoAlpha: 0, duration: 0.34, ease: "power2.in", stagger: 0.03 }, 0.02)
      .to(q(".cover-seal"), { scale: 1.14, filter: "brightness(1.35)", duration: 0.12 }, 0.02)
      .to(q(".cover-seal"), { scale: 0.55, autoAlpha: 0, duration: 0.22, ease: "power2.in" }, 0.14)
      .to(q(".cover-barrel"), { scaleY: 0.3, duration: 0.16, ease: "power2.inOut" }, 0.36)
      // hand over from the cover's single rod to the hero's two rollers
      .set(q(".cover"), { autoAlpha: 0 }, 0.74)
      .set(q(".roller"), { autoAlpha: 1 }, 0.74)
      .fromTo(q(".roller-top"), { y: mid - rollerH }, { y: mid - rollerH - 5, duration: 0.2, ease: "power1.out" }, 0.74)
      .fromTo(q(".roller-bottom"), { y: -(H - mid - rollerH) }, { y: -(H - mid - rollerH) + 5, duration: 0.2, ease: "power1.out" }, 0.74)
      .call(clip, undefined, 0.74)
      // unroll
      .to(gap, { top: 0, bottom: 0, duration: 0.95, ease: "power2.inOut", onUpdate: clip }, 0.94)
      .to(q(".roller-top"), { y: 0, duration: 0.95, ease: "power2.inOut" }, 0.94)
      .to(q(".roller-bottom"), { y: 0, duration: 0.95, ease: "power2.inOut" }, 0.94)
      .fromTo(q(".hero-toran"), { y: mid - 5 - rollerH * 0.4 }, { y: 0, duration: 0.95, ease: "power2.inOut" }, 0.94)
      .fromTo(q(".hero-toran"), { rotation: 0 }, { keyframes: [{ rotation: 1.2, duration: 0.25 }, { rotation: -0.7, duration: 0.35 }, { rotation: 0, duration: 0.5 }], ease: "sine.inOut" }, 1.85)
      .fromTo(q(".hero-reveal"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 }, 1.6);
  });

  return (
    <div ref={root} className="opening">
      <section id="home" className="hero" aria-label={`${couple.groom} weds ${couple.bride}`}>
        <div className="hero-paper" style={opened ? { clipPath: "none" } : undefined}>
          <div className="hero-scene">
            <Image src="/art/hero-scene.webp" alt="" fill priority sizes="(max-width: 480px) 100vw, 480px" />
            <Temple opened={opened} />
          </div>
          <div className="hero-toran">
            <Image
              src="/art/hero-toran.webp"
              alt="Marigold torans and temple bells"
              fill
              priority
              sizes="(max-width: 480px) 100vw, 480px"
            />
          </div>
          <h1 className="hero-names">
            <span className="hero-reveal hero-kicker">{hero.kicker}</span>
            <span className="hero-reveal name">{couple.groom}</span>
            <span className="hero-reveal weds">weds</span>
            <span className="hero-reveal name">{couple.bride}</span>
          </h1>
          <a className="hero-reveal hero-hint" href="#invitation">
            <span>Scroll to begin</span>
            <i aria-hidden="true" />
          </a>
        </div>
        <div className="roller roller-top" aria-hidden="true">
          <Roller />
        </div>
        <div className="roller roller-bottom" aria-hidden="true">
          <Roller />
        </div>
      </section>

      {!opened && (
        <button type="button" className="cover" onClick={open} aria-label="Open the invitation">
          <span className="cover-glow" aria-hidden="true" />
          <span className="cover-text cover-top">
            <span className="cover-om" lang="sa">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <span className="cover-kicker">{cover.kicker}</span>
            <span className="cover-names">
              <span>{couple.groom}</span>
              <span className="amp">&amp;</span>
              <span>{couple.bride}</span>
            </span>
          </span>
          <span className="cover-scroll" aria-hidden="true">
            <ScrollBody className="cover-barrel" />
            <Thread className="cover-thread t1" />
            <Thread className="cover-thread t2" />
            <span className="cover-seal">
              <Seal initials="R·H" />
              <span className="cover-ripple" />
            </span>
            <Tassel className="cover-tassel l" />
            <Tassel className="cover-tassel r" />
          </span>
          <span className="cover-text cover-bottom">
            <span className="cover-date">{cover.dateLine}</span>
            <span className="cover-cta">Tap anywhere to unroll</span>
          </span>
        </button>
      )}
    </div>
  );
}
