// Derives the reel artwork from our own paintings (no third-party art).
//   node scripts/build-art.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const OUT = "public/art/";
mkdirSync(OUT, { recursive: true });
const webp = { quality: 86, effort: 6, smartSubsample: true };

// Scene 1: the palace skyline (temple, domes and gardens) above the path.
await sharp("public/hero.webp").extract({ left: 0, top: 690, width: 1100, height: 470 }).webp(webp).toFile(OUT + "palace.webp");

// Scenes 2, 3 and 5: chhatris with peacocks, upscaled for 3x screens.
await sharp("public/garden.webp").resize({ width: 1080, kernel: "lanczos3" }).sharpen({ sigma: 0.55 }).webp(webp).toFile(OUT + "chhatri.webp");

// Scene 1: Lord Ganesha in a circle, from our painting.
const size = 720;
const circle = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);
await sharp("public/0.webp")
  .extract({ left: 78, top: 40, width: 460, height: 460 })
  .resize({ width: size, kernel: "lanczos3" })
  .sharpen({ sigma: 0.55 })
  .ensureAlpha()
  .composite([{ input: circle, blend: "dest-in" }])
  .webp({ ...webp, alphaQuality: 92 })
  .toFile(OUT + "ganesha.webp");

console.log("art built →", OUT);
