// Static checks on the production build of the Mameru invitation.
//   npm run build && node verify.mjs
import { existsSync, readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { mosal } from "./app/content.ts";

const html = readFileSync(".next/server/app/index.html", "utf8");
const has = (s) => assert.ok(html.includes(s), "missing: " + s);

for (const s of [
  "Mameru",
  "Mameru Invitation",
  "श्री गणेशाय नमः",
  "वक्रतुण्ड महाकाय",
  "the Mameru of",
  "bhanej",
  "With love from the Mosal",
  "Hemantsinh Dipsinh Chauhan",
  "Ritaben Hemantsinh Chauhan",
  "Ashoksinh Ramsinh Parmar",
  "Sheetalben Ashoksinh Parmar",
  "Chandrakishor Bhavan",
  "Sunday, 28 February 2027",
  "og:image",
  "og.jpg",
])
  has(s);
// Mama & mami (from app/content.ts) appear on the page.
for (const n of [mosal.mama, mosal.mami]) has(n);

assert.ok(html.indexOf(">Raj<") < html.indexOf(">Hardi<"), "Raj first");
assert.ok(!/gallery/i.test(html), "no gallery");
// No phone numbers or the family residence on this invitation.
for (const secret of ["94277", "87805", "919427707635", "Dholikuva", "/Users/prithvi"]) assert.ok(!html.includes(secret), "leaked: " + secret);

for (const f of ["hero-scene", "hero-toran", "garden", "pond", 4]) assert.ok(existsSync(`public/art/${f}.webp`), "missing art " + f);
for (const f of ["gateway.webp", "doors.webp", "aperture.svg", "pathway.webp", "hero.webp", "lotus-border.svg"])
  assert.ok(existsSync("public/" + f), "missing " + f);
assert.ok(statSync("public/og.jpg").size < 300 * 1024, "og.jpg under 300 KB for WhatsApp");

console.log("Verified the Mameru invitation: content, parents, mosal, privacy, artwork and preview image.");
