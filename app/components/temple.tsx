"use client";
// Brings the hero painting to life (ported from v1 by Codex): the couple walks
// up the temple path, the saffron dhwaja flutters on the shikhara, flowering
// branches sway, birds cross the sky and the lotus ponds shimmer.
//
// Overlays are registered to the full 1100×1650 hero painting (public/hero.webp)
// and positioned inside .hero-scene, which shows painting rows 560–1650.
import { useEffect, useRef, useState } from "react";

// Saffron flag: the staff stays fixed; each fold travels outward with
// increasing amplitude.
function cloth(phase: number) {
  const edge = (i: number, side: number) => {
    const t = i / 30;
    const wave = 2 * Math.PI * (1.22 * t - phase);
    const x = t * (155 + 5 * Math.cos(phase * 2 * Math.PI));
    const y = 16 + 10 * t + (17 * t + 2) * Math.sin(wave) * t + 5 * t * Math.sin(2 * wave);
    const halfWidth = 15 * (1 - t ** 1.6) * (1 + 0.09 * Math.sin(wave));
    return x.toFixed(2) + "," + (y + side * halfWidth).toFixed(2);
  };
  return (
    "M" +
    Array.from({ length: 31 }, (_, i) => edge(i, -1)).join(" L") +
    " L" +
    Array.from({ length: 31 }, (_, i) => edge(30 - i, 1)).join(" L") +
    "Z"
  );
}

function Dhwaja() {
  const flag = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = flag.current!;
    const path = svg.querySelector("path")!;
    const gradient = svg.querySelector("linearGradient")!;
    let frame = 0;
    const flutter = (time: number) => {
      const phase = time / 1950 + 0.065 * Math.sin(time / 690);
      path.setAttribute("d", cloth(phase));
      gradient.setAttribute("gradientTransform", "translate(" + (130 * (phase % 1)).toFixed(2) + " 0)");
      frame = requestAnimationFrame(flutter);
    };
    frame = requestAnimationFrame(flutter);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <svg ref={flag} className="dhwaja" viewBox="0 0 164 60" preserveAspectRatio="none">
      <defs>
        <linearGradient id="saffron" gradientUnits="userSpaceOnUse" x1="0" x2="130" spreadMethod="repeat">
          <stop stopColor="#a92607" />
          <stop offset=".32" stopColor="#f4450b" />
          <stop offset=".48" stopColor="#ff8519" />
          <stop offset=".74" stopColor="#d52c06" />
          <stop offset="1" stopColor="#a92607" />
        </linearGradient>
      </defs>
      <path fill="url(#saffron)" stroke="#b02b07" strokeWidth="1.7" d={cloth(0)} />
    </svg>
  );
}

// The couple, cut from the painting with clip paths and walked up the path.
function Procession() {
  return (
    <svg className="procession" viewBox="0 0 540 660" preserveAspectRatio="none">
      <defs>
        <image id="painting" href="/hero.webp" x="-760" y="-2280" width="2160" height="3240" />
        <clipPath id="sherwani">
          <path d="M375 24Q413 17 424 50L411 54Q438 66 411 96L407 115L460 143Q480 194 483 328L500 420L459 439L454 430Q405 441 330 427L341 290Q319 288 302 259L327 144L374 121L367 96Q344 51 379 40Z" />
        </clipPath>
        <clipPath id="lehenga">
          <path d="M215 170L230 111Q244 80 274 100Q287 107 277 165Q306 172 308 191L314 229L312 257L320 269Q295 285 295 231L289 259Q325 314 394 604Q310 660 156 637Q61 620 34 582L90 487L132 410L119 397Q185 264 195 201Q199 169 215 170Z" />
        </clipPath>
        <clipPath id="left-leg">
          <path d="M348 420L396 423L394 565L379 568Z" />
        </clipPath>
        <clipPath id="right-leg">
          <path d="M399 420H445L426 545L435 562L424 574H402Z" />
        </clipPath>
        <radialGradient id="walk-shadow">
          <stop stopColor="#53152a" stopOpacity=".62" />
          <stop offset="1" stopColor="#703211" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="walk">
        <ellipse cx="380" cy="569" rx="115" ry="34" fill="url(#walk-shadow)" />
        <ellipse cx="208" cy="605" rx="225" ry="56" fill="url(#walk-shadow)" />
        <g className="stride left-step">
          <use href="#painting" clipPath="url(#left-leg)" />
        </g>
        <g className="stride right-step">
          <use href="#painting" clipPath="url(#right-leg)" />
        </g>
        <g className="groom">
          <use href="#painting" clipPath="url(#sherwani)" />
        </g>
        <g className="bride">
          <use href="#painting" clipPath="url(#lehenga)" />
        </g>
      </g>
    </svg>
  );
}

export function Temple({ opened }: { opened: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause off-screen; restart the walk when the guest scrolls back up.
  useEffect(() => {
    const el = scene.current;
    if (!el || !opened || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.12) setVisible(false);
        else if (entry.intersectionRatio >= 0.4) setVisible(true);
      },
      { threshold: [0.12, 0.4] },
    );
    io.observe(el.closest(".hero") ?? el);
    return () => io.disconnect();
  }, [opened]);

  const live = opened && visible;
  return (
    <div className={"temple" + (live ? " moving" : "")} ref={scene} aria-hidden="true">
      {live && (
        <>
          <span className="flag-sky" />
          <Dhwaja />
        </>
      )}
      <span className="canopy west" />
      <span className="canopy east" />
      <div className="pathway" />
      <Procession />
      <div className="sunlight" />
      <span className="ripple" />
      <span className="ripple" />
      <div className="flock">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 32 16">
            <path d="M0 2Q9 1 16 11Q22 1 32 3Q22 4 16 15Q10 5 0 2" />
          </svg>
        ))}
      </div>
    </div>
  );
}
