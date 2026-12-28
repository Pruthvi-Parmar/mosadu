"use client";
import Image from "next/image";
import { useState } from "react";
import { closing, couple, rsvp } from "../content";
import { ArchTop, Icon, Seal, Sunburst } from "./ornaments";

const ICONS = [Icon.joy, Icon.maybe, Icon.decline];

export function Rsvp({ phone }: { phone: string }) {
  const [answer, setAnswer] = useState<string>("");
  const [guests, setGuests] = useState(1);
  const declining = answer === rsvp.options[2];

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("guest") || "").trim();
    const note = String(f.get("message") || "").trim();
    const lines = [
      `🙏 RSVP — ${couple.groom} & ${couple.bride}'s wedding`,
      `Name: ${name}`,
      `Response: ${answer}`,
      ...(declining ? [] : [`Guests: ${guests}`]),
      ...(note ? [`Message: ${note}`] : []),
    ];
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  return (
    <section id="rsvp" className="rsvp">
      <div className="rsvp-arch">
        <ArchTop className="arch-top" lobes={3} aria-hidden="true" />
        <form className="rsvp-body" onSubmit={submit}>
          <Sunburst className="sunburst small" aria-hidden="true" />
          <p className="script-eyebrow">kindly reply</p>
          <h2 className="title">Will you join us?</h2>
          <p className="subtitle">Let the family know if you will be joining the celebrations.</p>

          <label className="field">
            <span>Your name *</span>
            <input name="guest" required autoComplete="name" placeholder="Full name" pattern=".*\S.*" />
          </label>

          <fieldset className="field">
            <legend>Will you attend? *</legend>
            <div className="choices">
              {rsvp.options.map((o, i) => {
                const I = ICONS[i];
                return (
                  <label key={o} className={"choice" + (answer === o ? " on" : "")}>
                    <input type="radio" name="answer" value={o} required checked={answer === o} onChange={() => setAnswer(o)} />
                    <I aria-hidden="true" />
                    <span>{o}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {!declining && (
            <div className="field">
              <span id="guests-label">Number of guests</span>
              <div className="stepper" role="group" aria-labelledby="guests-label">
                <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}>
                  −
                </button>
                <output aria-live="polite">{guests}</output>
                <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))}>
                  +
                </button>
              </div>
            </div>
          )}

          <label className="field">
            <span>Message for the couple (optional)</span>
            <textarea name="message" rows={3} placeholder="Your blessings…" />
          </label>

          <button type="submit" className="cta">
            Send RSVP on WhatsApp <Icon.arrow aria-hidden="true" />
          </button>
          <p className="fineprint">This opens WhatsApp with your reply ready — just press send.</p>
        </form>
      </div>
    </section>
  );
}

export function Monogram({ onNotice }: { onNotice: (m: string) => void }) {
  return (
    <section className="monogram">
      <div className="medallion" data-reveal>
        <span className="medallion-ring" aria-hidden="true" />
        <span className="medallion-ring r2" aria-hidden="true" />
        <Seal initials="R·H" className="medallion-coin" aria-hidden="true" />
      </div>
      <p className="kicker" data-reveal>
        Our wedding hashtag
      </p>
      <p className="hashtag" data-reveal>
        {couple.hashtag}
      </p>
      <p className="subtitle" data-reveal>
        Share your moments with us using this tag.
      </p>
      <button
        type="button"
        className="pill solid"
        data-reveal
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(couple.hashtag);
            onNotice("Hashtag copied");
          } catch {
            onNotice(couple.hashtag);
          }
        }}
      >
        Copy hashtag
      </button>
    </section>
  );
}

export function Closing({ onNotice }: { onNotice: (m: string) => void }) {
  const url = () => location.origin + "/";
  const text = () => `${closing.shareTitle}\n${closing.shareLine}\n${url()}`;
  return (
    <footer id="share" className="closing">
      <p className="script-eyebrow" data-reveal>
        with love and gratitude
      </p>
      <h2 className="title" data-reveal>
        Thank you
      </h2>
      <p className="subtitle" data-reveal>
        We can’t wait to celebrate this day with you.
      </p>
      <p className="closing-names" data-reveal>
        <span>{couple.groom}</span>
        <i>weds</i>
        <span>{couple.bride}</span>
      </p>
      <p className="apology" data-reveal>
        {closing.apology}
      </p>
      <p className="kicker" data-reveal>
        Share this invitation
      </p>
      <div className="share" data-reveal>
        <button
          type="button"
          className="pill"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url());
              onNotice("Link copied");
            } catch {
              onNotice(url());
            }
          }}
        >
          Copy link
        </button>
        <a className="pill" href="https://wa.me/" target="_blank" rel="noopener noreferrer"
          onClick={(e) => { e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(text())}`; }}>
          WhatsApp
        </a>
        <a className="pill" href="mailto:" onClick={(e) => { e.currentTarget.href = `mailto:?subject=${encodeURIComponent(closing.shareTitle)}&body=${encodeURIComponent(text())}`; }}>
          Email
        </a>
        <a className="pill" href="sms:" onClick={(e) => { e.currentTarget.href = `sms:?&body=${encodeURIComponent(text())}`; }}>
          SMS
        </a>
        <button
          type="button"
          className="pill"
          onClick={() => {
            if (navigator.share) navigator.share({ title: document.title, text: text(), url: url() }).catch(() => {});
            else onNotice("Use Copy link to share");
          }}
        >
          Share
        </button>
      </div>
      <div className="pond" aria-hidden="true">
        {/* Eager, low priority: lazy loading at the very end of the page proved unreliable on iPhone in v1. */}
        <Image src="/art/pond.webp" alt="" fill loading="eager" fetchPriority="low" sizes="(max-width: 480px) 100vw, 480px" />
      </div>
    </footer>
  );
}
