// Renders scripts/og.html to public/og.jpg (1200x630) for link previews.
//   node scripts/build-og.mjs     (needs network for Google Fonts)
import { chromium } from "playwright";
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
// Background crops from the hero painting (git-ignored intermediates).
const hero = path.join(here, "..", "public", "hero.webp");
await sharp(hero).extract({ left: 0, top: 640, width: 1100, height: 1010 }).resize({ width: 1200 }).jpeg({ quality: 82 }).toFile(path.join(here, "og-scene.jpg"));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto("file://" + path.join(here, "og.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: "png" });
await browser.close();
const out = path.join(here, "..", "public", "og.jpg");
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
const { statSync } = await import("node:fs");
console.log("wrote", out, Math.round(statSync(out).size / 1024) + " KB");
