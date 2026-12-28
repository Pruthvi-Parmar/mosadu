// Builds the layered, retina-ready artwork in public/art from the v1 paintings.
//   node scripts/build-art.mjs
// Sources stay in public/ (hero.webp, doors.webp, garden.webp, pond.webp, 0-4.webp).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "public/";
const OUT = "public/art/";
mkdirSync(OUT, { recursive: true });

const webp = { quality: 86, effort: 6, smartSubsample: true };
const up = (img, w) =>
  img.resize({ width: w, kernel: "lanczos3" }).sharpen({ sigma: 0.55, m1: 0.4, m2: 1.2 });

// Hero: split into the hanging toran (top) and the temple scene (bottom) so the
// sky between them can stretch to any phone height without cropping either.
await sharp(SRC + "hero.webp")
  .extract({ left: 0, top: 0, width: 1100, height: 540 })
  .webp(webp)
  .toFile(OUT + "hero-toran.webp");
await sharp(SRC + "hero.webp")
  .extract({ left: 0, top: 560, width: 1100, height: 1090 })
  .webp(webp)
  .toFile(OUT + "hero-scene.webp");

// Ceremony paintings, garden and pond: upscale ~1.75x for 3x phone screens.
for (const name of ["0", "1", "2", "3", "4", "garden", "pond"]) {
  await up(sharp(SRC + name + ".webp"), 1080).webp(webp).toFile(OUT + name + ".webp");
}

// The temple gateway (public/gateway.webp, public/doors.webp, public/aperture.svg)
// comes from v1 as-is and needs no processing.

console.log("art built →", OUT);
