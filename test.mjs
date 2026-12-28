// End-to-end checks for the Mameru reel.
//   npm run build && npm test            (starts `next start` on :3210)
//   URL=https://rajwedshardimameru.vercel.app npm test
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

const results = [];
async function run(name, type, opts, { full = false, reduced = false } = {}) {
  const browser = await type.launch();
  const ctx = await browser.newContext({ ...opts, reducedMotion: reduced ? "reduce" : "no-preference" });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  p.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 200)));
  p.on("response", (r) => r.status() >= 400 && errors.push(r.status() + " " + r.url()));
  const snap = (n) => p.screenshot({ path: `${OUT}/${name}-${n}.png` });
  const noOverflow = async (w) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "overflow at " + w);
  const active = () => p.evaluate(() => [...document.querySelectorAll(".scene")].findIndex((s) => s.classList.contains("is-active") && Math.abs(s.getBoundingClientRect().top) < innerHeight * 0.4));
  try {
    await p.goto(base, { waitUntil: "networkidle" });
    assert.match(await p.title(), /^Mameru · Raj/);
    assert.equal(await p.locator(".scene").count(), 5, "five scenes");
    assert.ok(!(await p.locator("body").innerText()).includes("Hardi"), "only Raj is named");
    assert.ok(await p.evaluate(() => document.documentElement.classList.contains("is-sealed")), "sealed until tapped");
    await snap("0-open");
    await p.locator(".open-btn").click();
    await p.waitForTimeout(reduced ? 600 : 4200);
    assert.ok(!(await p.evaluate(() => document.documentElement.classList.contains("is-sealed"))), "unsealed after tap");
    assert.equal(await active(), 0, "scene 1 active");
    await snap("1-prayer");
    assert.ok(Number(await p.locator(".ganesha").evaluate((e) => getComputedStyle(e).opacity)) > 0.9, "Ganesha shown");

    if (full) {
      // Plays on by itself like the reel...
      await p.waitForFunction(() => {
        const s = document.querySelectorAll(".scene")[1];
        return Math.abs(s.getBoundingClientRect().top) < 4 && s.classList.contains("is-active");
      }, null, { timeout: 12000 });
      await p.waitForTimeout(3500);
      await snap("2-welcome");
      // ...until the guest takes over.
      await p.evaluate(() => window.dispatchEvent(new Event("touchstart")));
      const y = await p.evaluate(() => scrollY);
      await p.waitForTimeout(9000);
      assert.ok(Math.abs((await p.evaluate(() => scrollY)) - y) < 50, "auto-advance stops after interaction");
    }
    for (let i = 1; i < 5; i++) {
      await p.evaluate((k) => window.scrollTo({ top: document.querySelectorAll(".scene")[k].offsetTop, behavior: "instant" }), i);
      await p.waitForTimeout(reduced ? 400 : 5200);
      assert.equal(await active(), i, "scene " + (i + 1) + " active");
      await noOverflow("scene " + (i + 1));
      await snap(`${i + 1}-scene`);
      // Every wiped line has finished revealing.
      const hidden = await p.evaluate((k) => [...document.querySelectorAll(".scene")[k].querySelectorAll(".reveal")].filter((r) => !getComputedStyle(r).clipPath.includes("-4%") && getComputedStyle(r).clipPath !== "none").length, i);
      assert.equal(hidden, 0, "all text revealed in scene " + (i + 1));
    }
    assert.deepEqual(errors, [], "no console errors or failed requests");
    results.push(name + " ok");
  } finally {
    await browser.close();
  }
}

try {
  await run("chromium-390", chromium, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, { full: true });
  await run("webkit-iphone13", webkit, { ...devices["iPhone 13"] }, { full: true });
  for (const [w, h] of [[320, 568], [375, 667], [412, 915], [430, 932], [1440, 900]]) await run(`chromium-${w}`, chromium, { viewport: { width: w, height: h } });
  await run("reduced-motion-390", chromium, { viewport: { width: 390, height: 844 } }, { reduced: true });
  console.log(results.join("\n"));
} finally {
  server?.kill();
}
