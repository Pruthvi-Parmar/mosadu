// Static checks on the production build of the Mameru reel.
//   npm run build && node verify.mjs
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { hosts } from "./app/content.ts";

const html = readFileSync(".next/server/app/index.html", "utf8");
const has = (s) => assert.ok(html.includes(s), "missing: " + s);
for (const s of [
  "श्री गणेशाय नमः", "वक्रतुण्ड महाकाय",
  "Hearty Welcomes You", "મોસાળું આમંત્રણ",
  "We Solicit Your Gracious Presence", "Mosaalu", "of our Bhanej", "S/o Mrs Ritaben", "Hemantsinh Chauhan",
  "Mameru Ceremony", "Awaiting Your Presence", "With Best Compliments",
  "og:image", "og.jpg",
]) has(s);
for (const n of [...hosts.groups.flat(), ...hosts.family]) has(n);
for (const s of ["February", ">27<", "2027", "Saturday, 1:00 PM Onwards", "Our Residence", "Dholikuva", "maps.app.goo.gl/gLV7GiRNRJ6R3UZX7"]) has(s);
assert.ok(/>Raj</.test(html), "Raj named");

// Only Raj: no bride, no bride's family. No numbers, no residence, nothing from the reference template.
const banned = ["Hardi", "Parmar", "Ashoksinh", "Sheetalben", "Ranveri", "94277", "87805",
  "digicaps", "digoape", "7009337494", "Virajsinh", "Devdhara", "Reshma", "Ramenrasinh", "Sumitraba", "/Users/prithvi"];
const js = readdirSync(".next/static/chunks", { recursive: true }).filter((f) => String(f).endsWith(".js"))
  .map((f) => readFileSync(path.join(".next/static/chunks", String(f)), "utf8")).join("\n");
for (const b of banned) {
  assert.ok(!html.includes(b), "page must not contain " + b);
  assert.ok(!js.includes(b), "scripts must not contain " + b);
}

// The song, when present, is wired into the page.
if (existsSync("public/audio/song.mp3")) assert.ok(html.includes("/audio/song.mp3"), "song not wired into the page");

for (const f of ["palace", "chhatri", "ganesha"]) assert.ok(existsSync(`public/art/${f}.webp`), "missing art " + f);
assert.ok(statSync("public/og.jpg").size < 300 * 1024, "og.jpg under 300 KB for WhatsApp");
console.log("Verified the Mameru reel: all five scenes' text, only Raj named, privacy, artwork and preview image.");
