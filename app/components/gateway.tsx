"use client";
// Pinned temple gateway. Scroll scrubs the doors open on their hinges, the
// sanctum light blooms, the camera pushes in and the invitation letter rises
// out of the light — then the stage releases and scrolls on. Scrolling back
// up reverses everything.
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { couple, letter } from "../content";
import { Divider, Star, cuspedArchPath } from "./ornaments";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function LetterCap({ flip }: { flip?: boolean }) {
  const d = cuspedArchPath(300, 46, 2, 5);
  return (
    <svg className={"letter-cap" + (flip ? " flip" : "")} viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true">
      <path d={d + " Z"} fill="#fdf5ea" />
      <path d={cuspedArchPath(300, 46, 10, 5)} fill="none" stroke="#c99a55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Gateway({ enabled }: { enabled: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!enabled) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".gate-stage",
            start: "top top",
            end: "+=230%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
        // The right leaf trails the left slightly, as if pushed by hand.
        tl.to(".leaf-left", { rotationY: 91, ease: "power1.inOut", duration: 0.36 }, 0.06)
          .to(".leaf-right", { rotationY: -91, ease: "power1.inOut", duration: 0.35 }, 0.09)
          .to(".leaf-shade", { opacity: 0.6, duration: 0.34 }, 0.06)
          .to(".gate-bloom", { opacity: 1, duration: 0.36 }, 0.16)
          .to(".gate-scene", { scale: 1.22, ease: "power1.inOut", duration: 0.34 }, 0.3)
          .fromTo(
            ".letter",
            { autoAlpha: 0, scale: 0.32, y: 30 },
            { autoAlpha: 1, scale: 1, y: 0, ease: "power2.out", duration: 0.3 },
            0.52,
          )
          .to(".gate-scene", { autoAlpha: 0.35, duration: 0.2 }, 0.66)
          .to({}, { duration: 0.14 });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [enabled] },
  );

  return (
    <section ref={root} className="gateway" aria-label="Invitation letter">
      <div className="gate-stage">
        <div className="gate-scene" aria-hidden="true">
          <Image className="gate-art" src="/gateway.webp" alt="" fill sizes="(max-width: 480px) 100vw, 480px" />
          <div className="gate-opening">
            <div className="leaf leaf-left">
              <Image className="leaf-art" src="/doors.webp" alt="" fill sizes="(max-width: 480px) 80vw, 400px" />
              <span className="leaf-shade" />
              <span className="leaf-plate">{couple.groom}</span>
            </div>
            <div className="leaf leaf-right">
              <Image className="leaf-art" src="/doors.webp" alt="" fill sizes="(max-width: 480px) 80vw, 400px" />
              <span className="leaf-shade" />
              <span className="leaf-plate">{couple.bride}</span>
            </div>
          </div>
          <span className="gate-bloom" />
        </div>

        <article className="letter">
          <LetterCap />
          <div className="letter-body">
            <Star className="letter-star" aria-hidden="true" />
            <p className="letter-eyebrow">{letter.eyebrow}</p>
            <h2 className="letter-title">{letter.title}</h2>
            <p className="letter-p dropcap">{letter.paragraphs[0]}</p>
            <Divider className="letter-divider" aria-hidden="true" />
            <p className="letter-p">{letter.paragraphs[1]}</p>
            <p className="letter-sign">
              <span>{letter.signedLabel}</span>
              {letter.signed.join(" & ")}
            </p>
            {letter.alsoSigned && <p className="letter-also">{letter.alsoSigned}</p>}
          </div>
          <LetterCap flip />
        </article>
      </div>
    </section>
  );
}
