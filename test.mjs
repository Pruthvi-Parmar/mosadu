// End-to-end checks for the invitation.
//   npm run build && npm test              (starts `next start` on :3210)
//   URL=https://rajhardi2027.vercel.app npm test
// Screenshots go to qa/test/ (git-ignored).
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { chromium, webkit, devices } from "playwright";

const OUT = "qa/test";
mkdirSync(OUT, { recursive: true });

let server;
let base = process.env.URL;
if (!base) {
  base = "http://localhost:3210";
  server = spawn("npx", ["next", "start", "-p", "3210"], { stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((ok, fail) => {
    server.stdout.on("data", (d) => /Ready|started|Local/.test(String(d)) && ok());
    server.on("exit", (c) => fail(new Error("next start exited " + c)));
    setTimeout(() => fail(new Error("next start timed out")), 30000);
  });
}

const PHONE = "919427707635";

// Protected Vercel previews: send the short-lived project OIDC token (from
// `vercel env pull` / .env.local) as a trusted-source header, only to the
// deployment's own origin. Run: URL=<preview> node --env-file=.env.local test.mjs
async function authorise(ctx) {
  const token = process.env.URL && process.env.VERCEL_OIDC_TOKEN;
  if (!token) return;
  await ctx.route(new URL(base).origin + "/**", (r) =>
    r.continue({ headers: { ...r.request().headers(), "x-vercel-trusted-oidc-idp-token": token } }),
  );
}
const results = [];

async function run(name, browserType, ctxOpts, { full = false } = {}) {
  const browser = await browserType.launch();
  const ctx = await browser.newContext(ctxOpts);
  await authorise(ctx);
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  p.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 200)));
  p.on("response", (r) => r.status() >= 400 && errors.push(r.status() + " " + r.url()));
  const snap = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.png` });
  const noOverflow = async (where) =>
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `horizontal overflow at ${where}`);
  const scrollTo = (sel, off = 0) =>
    p.evaluate(([s, o]) => {
      const el = document.querySelector(s);
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + o, behavior: "instant" });
    }, [sel, off]);

  try {
    await p.goto(base, { waitUntil: "networkidle" });
    assert.match(await p.title(), /^Mameru · Raj weds Hardi/);
    assert.equal(await p.getByText(/gallery/i).count(), 0, "gallery removed");
    assert.deepEqual(
      (await p.locator(".hero-names .name").allTextContents()).map((t) => t.trim()),
      ["Raj", "Hardi"],
      "Raj is named first",
    );
    assert.deepEqual(await p.locator(".arch .person").allTextContents(), ["Raj", "Hardi"]);
    assert.match(await p.locator(".cover-om").innerText(), /श्री गणेशाय नमः/, "Sanskrit salutation on the cover");
    assert.match(await p.locator(".shloka").innerText(), /वक्रतुण्ड/, "Sanskrit shloka in the arch");
    await snap("0-cover");
    await noOverflow("cover");

    // Open: one tap starts the music and unrolls the scroll.
    await p.locator(".cover").click();
    await p.locator(".menu-btn").waitFor({ timeout: 6000 });
    await p.waitForTimeout(600);
    await snap("1-hero");
    const audio = await p.evaluate(() => {
      const a = document.querySelector("audio");
      return a && { src: a.currentSrc || a.src, paused: a.paused, loop: a.loop };
    });
    if (audio) assert.ok(audio.loop, "music loops");
    if (full) {
      // The hero comes alive: the couple walks and the dhwaja flutters.
      assert.equal(await p.locator(".temple.moving").count(), 1, "hero animation running");
      assert.equal(await p.locator(".dhwaja").count(), 1, "dhwaja rendered");
      const walk = await p.locator(".walk").evaluate((e) => getComputedStyle(e).animationName);
      assert.equal(walk, "approach", "couple walks up the path");
    }
    if (full && audio) {
      assert.equal(audio.paused, false, "music plays after the opening tap");
      await p.locator(".music-toggle").click();
      assert.equal(await p.evaluate(() => document.querySelector("audio").paused), true, "pause works");
      await p.locator(".music-toggle").click();
      await p.waitForTimeout(300);
      assert.equal(await p.evaluate(() => document.querySelector("audio").paused), false, "resume works");
    }

    for (const s of ["#invitation", "#blessings", "#countdown", "#celebrations", "#mameru", "#shubh-vivah", "#swagatam", "#share"]) {
      await scrollTo(s, -20);
      await p.waitForTimeout(full ? 700 : 250);
      await noOverflow(s);
      await snap("2-" + s.slice(1));
    }
    // The elephant footer must actually load (it failed on iPhone in v1).
    await scrollTo(".pond", -200);
    await p.waitForFunction(() => document.querySelector(".pond img")?.naturalWidth > 0, null, { timeout: 8000 });

    // Gateway: doors open + letter appears, and reverses on scroll-up.
    if (full) {
      const vh = await p.evaluate(() => innerHeight);
      await scrollTo(".gateway", vh * 1.75);
      await p.waitForTimeout(1200);
      await snap("3-letter");
      // Mid-way the doors are clearly swung open on their hinges.
      await scrollTo(".gateway", vh * 0.55);
      await p.waitForTimeout(1200);
      const angle = await p.locator(".leaf-left").evaluate((e) => {
        const m = new DOMMatrix(getComputedStyle(e).transform);
        return Math.round((Math.acos(Math.max(-1, Math.min(1, m.m11))) * 180) / Math.PI);
      });
      assert.ok(angle >= 45, "left door rotated " + angle + "°");
      await scrollTo(".gateway", vh * 1.75);
      await p.waitForTimeout(800);
      assert.ok(Number(await p.locator(".letter").evaluate((e) => getComputedStyle(e).opacity)) > 0.95, "letter visible after doors open");
      await scrollTo(".gateway", 0);
      await p.waitForTimeout(1200);
      assert.ok(Number(await p.locator(".letter").evaluate((e) => getComputedStyle(e).opacity)) < 0.05, "letter hidden when scrolled back");
    }

    // RSVP hands off to WhatsApp with a prepared message (only when enabled).
    if (await p.locator("#rsvp").count()) {
    await scrollTo("#rsvp", 0);
    await p.evaluate(() => {
      window.__opened = [];
      window.open = (u) => (window.__opened.push(u), null);
    });
    await p.fill("input[name=guest]", "Asha Patel");
    await p.locator(".choice").first().click();
    await p.locator(".cta").click();
    const wa = await p.evaluate(() => window.__opened[0]);
    assert.ok(wa && wa.startsWith(`https://wa.me/${PHONE}?text=`), "RSVP opens WhatsApp to the approved number");
    const msg = decodeURIComponent(wa.split("text=")[1]);
    assert.match(msg, /Asha Patel/);
    assert.match(msg, /Joyfully attending/);
    }

    await p.getByLabel("Open menu").click();
    assert.ok(await p.locator(".menu ul").isVisible(), "menu opens");
    assert.deepEqual(errors, [], "no console errors or failed requests");
    results.push(name + " ok");
  } finally {
    await browser.close();
  }
}

// Countdown states with a fixed clock.
async function countdown() {
  const browser = await chromium.launch();
  for (const [when, expect] of [
    ["2027-01-10T10:00:00+05:30", "Counting the days"],
    ["2027-02-28T10:00:00+05:30", "The day is here"],
    ["2027-03-05T10:00:00+05:30", "Forever begins"],
  ]) {
    const ctx = await browser.newContext();
    await authorise(ctx);
    const p = await ctx.newPage();
    await p.clock.setFixedTime(new Date(when));
    await p.goto(base);
    await p.waitForFunction((t) => document.querySelector("#countdown .title")?.textContent === t, expect, { timeout: 8000 });
    await ctx.close();
  }
  await browser.close();
  results.push("countdown states ok");
}

try {
  // Full motion + audio on the primary phone size, in Chromium and WebKit.
  await run("chromium-390", chromium, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, { full: true });
  await run("webkit-iphone13", webkit, { ...devices["iPhone 13"] }, { full: true });
  for (const [w, h] of [[320, 568], [375, 667], [412, 915], [430, 932], [768, 1024], [1440, 900]]) {
    await run(`chromium-${w}`, chromium, { viewport: { width: w, height: h } });
  }
  await run("reduced-motion-390", chromium, { viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await countdown();
  console.log(results.join("\n"));
} finally {
  server?.kill();
}
